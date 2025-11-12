'use strict';

const supplierModel = require('../models/supplier.model');
const { BadRequestError, NotFoundError } = require('../core/error.response');
const { getInfoData } = require('../utils/object.utils');
const { removeEmptyFields } = require('../utils/filter.utils');

class SupplierService {
    static async getAllSupplier() {
        return await supplierModel.find().lean();
    }

    static async getSupplierById(supplierId) {
        const supplier = await supplierModel.findById(supplierId).lean();
        if (!supplier) throw new NotFoundError('Không tìm thấy nhà cung cấp');
        return supplier;
    }

    static async createSupplier(payload) {
        const cleanedPayload = removeEmptyFields(payload);
        const newSupplier = await supplierModel.create(cleanedPayload);

        return getInfoData({
            fields: [
                '_id',
                'name',
                'email',
                'phone',
                'address',
                'contactPerson',
            ],
            object: newSupplier,
        });
    }

    static async updateSupplier(supplierId, payload) {
        const cleanedPayload = removeEmptyFields(payload);
        if (Object.keys(cleanedPayload).length === 0)
            throw new BadRequestError('Không có dữ liệu hợp lệ để cập nhật');

        const updatedSupplier = await supplierModel.findByIdAndUpdate(
            supplierId,
            cleanedPayload,
            { new: true, runValidators: true }
        );
        if (!updatedSupplier)
            throw new NotFoundError('Không tìm thấy nhà cung cấp');

        return getInfoData({
            fields: [
                '_id',
                'name',
                'email',
                'phone',
                'address',
                'contactPerson',
            ],
            object: updatedSupplier,
        });
    }

    static async deleteSupplier(supplierId) {
        const deleted = await supplierModel.findByIdAndDelete(supplierId);
        if (!deleted) throw new NotFoundError('Không tìm thấy nhà cung cấp');
        return Boolean(deleted);
    }
}

module.exports = SupplierService;
