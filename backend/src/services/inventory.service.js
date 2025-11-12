'use strict';

const inventoryLogModel = require('../models/inventoryLog.model');
const productModel = require('../models/product.model');
const { BadRequestError, NotFoundError } = require('../core/error.response');
const { getInfoData } = require('../utils/object.utils');
const { removeEmptyFields } = require('../utils/filter.utils');

class InventoryLogService {
    /**
     * Lấy danh sách tất cả bản ghi tồn kho
     */
    static async getAllInventoryLog() {
        return await inventoryLogModel
            .find()
            .populate('productId', 'name sku')
            .populate('createdBy', 'name email')
            .sort({ createdAt: -1 })
            .lean();
    }

    /**
     * Lấy chi tiết một bản ghi tồn kho theo ID
     */
    static async getInventoryLogById(inventoryId) {
        const inventory = await inventoryLogModel
            .findById(inventoryId)
            .populate('productId', 'name sku')
            .populate('createdBy', 'name email')
            .lean();

        if (!inventory)
            throw new NotFoundError('Không tìm thấy bản ghi tồn kho');

        return inventory;
    }

    /**
     * Tạo bản ghi tồn kho mới (import / export)
     */
    static async createInventoryLog({
        productId,
        type,
        quantity,
        referenceId,
        refType,
        user,
        note,
    }) {
        // 1. Kiểm tra dữ liệu đầu vào
        if (!productId || !quantity || !type || !refType) {
            throw new BadRequestError(
                'Thiếu dữ liệu bắt buộc: productId, quantity, type hoặc refType'
            );
        }

        if (!['import', 'export'].includes(type)) {
            throw new BadRequestError(
                'Loại thao tác phải là import hoặc export'
            );
        }

        if (!['Order', 'Import'].includes(refType)) {
            throw new BadRequestError('refType phải là Order hoặc Import');
        }

        if (quantity <= 0) {
            throw new BadRequestError('Số lượng phải lớn hơn 0');
        }

        // 2. Kiểm tra sự khớp giữa type và refType
        const validRefType =
            (type === 'import' && refType === 'Import') ||
            (type === 'export' && refType === 'Order');
        if (!validRefType) {
            throw new BadRequestError(
                'refType không khớp với loại thao tác (import → Import, export → Order)'
            );
        }

        // 3. Kiểm tra sản phẩm tồn tại
        const product = await productModel.findById(productId);
        if (!product) {
            throw new NotFoundError('Sản phẩm không tồn tại');
        }

        // 4. Cập nhật tồn kho
        if (typeof product.stock !== 'number') {
            product.stock = 0;
        }

        if (type === 'export') {
            if (product.stock < quantity) {
                throw new BadRequestError('Không đủ hàng trong kho để xuất');
            }
            product.stock -= quantity;
        } else {
            product.stock += quantity;
        }

        await product.save();

        // 5. Ghi log nhập/xuất kho
        const newLog = await inventoryLogModel.create({
            productId,
            type,
            quantity,
            referenceId,
            refType,
            createdBy: user.userId,
            note,
        });

        // 6. Trả về dữ liệu cần thiết
        return getInfoData({
            fields: [
                '_id',
                'productId',
                'type',
                'quantity',
                'refType',
                'referenceId',
                'createdBy',
                'note',
                'createdAt',
            ],
            object: newLog,
        });
    }

    /**
     * Cập nhật bản ghi tồn kho (chỉ được phép chỉnh note hoặc referenceId)
     */
    static async updateInventoryLog({ inventoryId, payload }) {
        const cleaned = removeEmptyFields(payload);
        const allowedFields = ['note', 'referenceId'];

        const invalidField = Object.keys(cleaned).find(
            (f) => !allowedFields.includes(f)
        );
        if (invalidField) {
            throw new BadRequestError(
                `Không thể cập nhật trường '${invalidField}'`
            );
        }

        const updated = await inventoryLogModel.findByIdAndUpdate(
            inventoryId,
            cleaned,
            {
                new: true,
                runValidators: true,
            }
        );

        if (!updated) throw new NotFoundError('Không tìm thấy bản ghi tồn kho');

        return updated;
    }

    /**
     * Xóa bản ghi tồn kho
     */
    static async deleteInventoryLog(inventoryId) {
        const deleted = await inventoryLogModel.findByIdAndDelete(inventoryId);
        if (!deleted) throw new NotFoundError('Không tìm thấy bản ghi tồn kho');

        return Boolean(deleted);
    }
}

module.exports = InventoryLogService;
