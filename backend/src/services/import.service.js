'use strict';

const importModel = require('../models/import.model');
const productModel = require('../models/product.model');
const inventoryLogModel = require('../models/inventoryLog.model');
const supplierModel = require('../models/supplier.model');
const { BadRequestError, NotFoundError } = require('../core/error.response');
const { removeEmptyFields } = require('../utils/filter.utils');

class ImportService {
    static async getAllImports() {
        return await importModel
            .find()
            .populate('supplierId', 'name phone email')
            .populate('createdBy', 'username')
            .lean();
    }

    static async getImportById(importId) {
        const imp = await importModel
            .findById(importId)
            .populate('supplierId', 'name phone email')
            .populate('createdBy', 'username')
            .lean();

        if (!imp) throw new NotFoundError('Không tìm thấy phiếu nhập');
        return imp;
    }

    static async createImport({ body, user }) {
        const { supplierId, items, note } = body;
        if (!supplierId || !items?.length)
            throw new BadRequestError(
                'Thiếu thông tin nhà cung cấp hoặc sản phẩm'
            );

        // Kiểm tra supplier tồn tại
        const supplier = await supplierModel.findById(supplierId);
        if (!supplier) throw new NotFoundError('Nhà cung cấp không tồn tại');

        try {
            const imp = await importModel.create({
                supplierId,
                products: [], // sẽ push từng item
                createdBy: user.userId,
                note,
            });

            const importId = imp._id;
            const importProducts = [];

            for (const item of items) {
                const product = await productModel.findById(item.productId);
                if (!product)
                    throw new NotFoundError(
                        `Sản phẩm không tồn tại: ${item.productId}`
                    );

                const quantity = item.quantity;
                const price = item.price ?? product.price;

                importProducts.push({
                    productId: product._id,
                    quantity,
                    price,
                });

                await inventoryLogModel.create({
                    productId: product._id,
                    type: 'import',
                    quantity,
                    referenceId: importId,
                    refType: 'Import',
                    createdBy: user.userId,
                    note: `Nhập hàng từ ${supplier.name}`,
                });

                product.stock = (product.stock || 0) + quantity;
                await product.save();
            }

            imp.products = importProducts;
            await imp.save();

            return await this.getImportById(importId);
        } catch (err) {
            throw err;
        }
    }

    static async updateImport({ importId, payload }) {
        const allowedFields = ['note', 'supplierId']; // chỉ cho phép update các trường này
        const cleaned = removeEmptyFields(payload);

        // loại bỏ các field không được phép
        const filtered = Object.fromEntries(
            Object.entries(cleaned).filter(([key]) =>
                allowedFields.includes(key)
            )
        );

        if (Object.keys(filtered).length === 0)
            throw new BadRequestError('Không có dữ liệu hợp lệ để cập nhật');

        const imp = await importModel.findById(importId);
        if (!imp) throw new NotFoundError('Không tìm thấy phiếu nhập');

        // nếu payload có products => báo lỗi
        if (payload.products)
            throw new BadRequestError(
                'Không được phép chỉnh sửa danh sách sản phẩm trong phiếu nhập'
            );

        // cập nhật
        Object.assign(imp, filtered);
        await imp.save();

        return await this.getImportById(importId);
    }

    static async deleteImport(importId) {
        const imp = await importModel.findById(importId);
        if (!imp) throw new NotFoundError('Không tìm thấy phiếu nhập');

        await importModel.findByIdAndDelete(importId);
        return true;
    }
}

module.exports = ImportService;
