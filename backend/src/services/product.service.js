'use strict';

const productModel = require('../models/product.model');
const inventoryLogModel = require('../models/inventoryLog.model');
const { BadRequestError, NotFoundError } = require('../core/error.response');
const { getInfoData } = require('../utils/object.utils');
const { removeEmptyFields } = require('../utils/filter.utils');
const { SafeFields } = require('../constants/product.constants');

class ProductService {
    static async getAllProducts() {
        return await productModel
            .find()
            .populate('categoryId', 'name')
            .populate('supplierId', 'name')
            .lean();
    }

    static async getProductById(productId) {
        const product = await productModel
            .findById(productId)
            .populate('categoryId', 'name')
            .populate('supplierId', 'name')
            .lean();

        if (!product) throw new NotFoundError('Không tìm thấy sản phẩm');
        return product;
    }

    static async createProduct(payload, user) {
        const cleaned = removeEmptyFields(payload);
        const newProduct = await productModel.create(cleaned);

        // Ghi log nếu có stock khởi tạo
        if (newProduct.stock && newProduct.stock > 0) {
            await inventoryLogModel.create({
                productId: newProduct._id,
                type: 'import',
                quantity: newProduct.stock,
                referenceId: null, // tạo mới không liên kết order/import
                refType: 'Manual',
                createdBy: user?.userId,
                note: 'Tạo mới sản phẩm với tồn kho ban đầu',
            });
        }

        return getInfoData({
            fields: SafeFields,
            object: newProduct,
        });
    }

    static async updateProduct(productId, payload, user) {
        const cleaned = removeEmptyFields(payload);
        if (Object.keys(cleaned).length === 0)
            throw new BadRequestError('Không có dữ liệu hợp lệ để cập nhật');

        const product = await productModel.findById(productId);
        if (!product) throw new NotFoundError('Không tìm thấy sản phẩm');

        const oldStock = product.stock ?? 0;
        Object.assign(product, cleaned);
        await product.save();

        // Nếu có thay đổi stock => ghi log chênh lệch
        const newStock = product.stock ?? 0;
        const diff = newStock - oldStock;
        if (diff !== 0) {
            await inventoryLogModel.create({
                productId: product._id,
                type: diff > 0 ? 'import' : 'export',
                quantity: Math.abs(diff),
                referenceId: null,
                refType: 'Manual',
                createdBy: user?.userId,
                note: `Điều chỉnh thủ công tồn kho từ ${oldStock} → ${newStock}`,
            });
        }

        return getInfoData({
            fields: SafeFields,
            object: product,
        });
    }

    static async deleteProduct(productId) {
        const deleted = await productModel.findByIdAndDelete(productId);
        if (!deleted) throw new NotFoundError('Không tìm thấy sản phẩm');
        return true;
    }
}

module.exports = ProductService;
