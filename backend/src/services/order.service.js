'use strict';

const orderModel = require('../models/order.model');
const orderDetailModel = require('../models/orderDetail.model');
const inventoryLogModel = require('../models/inventoryLog.model');
const productModel = require('../models/product.model');
const customerModel = require('../models/customer.model');
const { BadRequestError, NotFoundError } = require('../core/error.response');
const { removeEmptyFields } = require('../utils/filter.utils');

class OrderService {
    /**
     * Lấy danh sách tất cả đơn hàng
     */
    static async getAllOrders() {
        return await orderModel
            .find()
            .populate('customerId', 'name phone email')
            .populate('createdBy', 'name email')
            .lean();
    }

    /**
     * Lấy chi tiết đơn hàng (bao gồm các dòng OrderDetail)
     */
    static async getOrderById(orderId) {
        const order = await orderModel
            .findById(orderId)
            .populate('customerId', 'name phone email')
            .populate('createdBy', 'name email')
            .lean();

        if (!order) throw new NotFoundError('Không tìm thấy đơn hàng');

        const orderDetails = await orderDetailModel
            .find({ orderId })
            .populate('productId', 'name price')
            .lean();

        return { ...order, details: orderDetails };
    }

    /**
     * Tạo đơn hàng mới (không dùng transaction, để tương thích MongoDB standalone)
     */
    static async createOrder({ body, user }) {
        const { customerId, items, paymentMethod, note } = body;
        if (!customerId || !items?.length)
            throw new BadRequestError(
                'Thiếu thông tin khách hàng hoặc sản phẩm'
            );

        const customer = await customerModel.findById(customerId);
        if (!customer) throw new NotFoundError('Khách hàng không tồn tại');

        try {
            // 1️⃣ Tạo order gốc
            const order = await orderModel.create({
                orderCode: `ORD-${Date.now()}`,
                customerId,
                createdBy: user.userId,
                paymentMethod,
                note,
                totalAmount: 0,
            });
            const orderId = order._id;

            const details = [];
            const inventoryLogs = [];

            for (const item of items) {
                const product = await productModel.findById(item.productId);
                if (!product)
                    throw new NotFoundError(
                        `Sản phẩm không tồn tại: ${item.productId}`
                    );

                if (product.stock < item.quantity)
                    throw new BadRequestError(
                        `Sản phẩm ${product.name} chỉ còn ${product.stock} trong kho`
                    );

                const price = product.price;
                const quantity = item.quantity;
                const totalPrice = price * quantity;

                // 2️⃣ Cập nhật tồn kho
                product.stock -= quantity;
                await product.save();

                // 3️⃣ Tạo inventory log
                inventoryLogs.push({
                    productId: product._id,
                    type: 'export',
                    quantity,
                    referenceId: orderId,
                    refType: 'Order',
                    createdBy: user.userId,
                    note: `Xuất cho đơn hàng ${order.orderCode}`,
                });

                details.push({
                    orderId,
                    productId: product._id,
                    quantity,
                    price,
                    totalPrice,
                });
            }

            // Lưu chi tiết đơn hàng
            await orderDetailModel.insertMany(details);

            // Lưu inventory log
            await inventoryLogModel.insertMany(inventoryLogs);

            // Cập nhật tổng tiền đơn hàng
            const totalAmount = details.reduce(
                (sum, d) => sum + d.totalPrice,
                0
            );
            await orderModel.findByIdAndUpdate(orderId, { totalAmount });

            return await this.getOrderById(orderId);
        } catch (err) {
            throw err;
        }
    }

    /**
     * Cập nhật đơn hàng (chỉ metadata, không sửa chi tiết)
     */
    static async updateOrder({ orderId, payload }) {
        const allowedFields = ['note', 'paymentMethod', 'status']; // tùy bạn có status hay không
        const cleaned = removeEmptyFields(payload);

        const filtered = Object.fromEntries(
            Object.entries(cleaned).filter(([key]) =>
                allowedFields.includes(key)
            )
        );

        if (Object.keys(filtered).length === 0)
            throw new BadRequestError('Không có dữ liệu hợp lệ để cập nhật');

        const order = await orderModel.findById(orderId);
        if (!order) throw new NotFoundError('Không tìm thấy đơn hàng');

        if (payload.items)
            throw new BadRequestError(
                'Không được phép chỉnh sửa danh sách sản phẩm trong đơn hàng'
            );

        Object.assign(order, filtered);
        await order.save();

        return await this.getOrderById(orderId);
    }

    /**
     * Xóa đơn hàng và chi tiết liên quan
     */
    static async deleteOrder(orderId) {
        const order = await orderModel.findById(orderId);
        if (!order) throw new NotFoundError('Không tìm thấy đơn hàng');

        await orderDetailModel.deleteMany({ orderId });
        await orderModel.findByIdAndDelete(orderId);

        return true;
    }
}

module.exports = OrderService;
