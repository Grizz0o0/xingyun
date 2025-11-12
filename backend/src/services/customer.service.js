'use strict';

const customerModel = require('../models/customer.model');
const { BadRequestError, NotFoundError } = require('../core/error.response');
const { getInfoData } = require('../utils/object.utils');
const { removeEmptyFields } = require('../utils/filter.utils');
const { SafeFields } = require('../constants/customer.constants');

class CustomerService {
    static async getAllCustomers() {
        return await customerModel
            .find()
            .populate('createdBy', 'name email')
            .lean();
    }

    static async getCustomerById(customerId) {
        const customer = await customerModel
            .findById(customerId)
            .populate('createdBy', 'name email')
            .lean();
        if (!customer) throw new NotFoundError('Không tìm thấy khách hàng');
        return customer;
    }

    static async createCustomer({ payload, user }) {
        const cleanedPayload = removeEmptyFields(payload);
        console.log(cleanedPayload);
        console.log(user);
        const newCustomer = await customerModel.create({
            ...cleanedPayload,
            createdBy: user.userId,
        });

        return getInfoData({
            fields: SafeFields,
            object: newCustomer,
        });
    }

    static async updateCustomer({ customerId, payload }) {
        const cleanedPayload = removeEmptyFields(payload);
        if (Object.keys(cleanedPayload).length === 0)
            throw new BadRequestError('Không có dữ liệu hợp lệ để cập nhật');

        const updatedCustomer = await customerModel.findByIdAndUpdate(
            customerId,
            cleanedPayload,
            { new: true, runValidators: true }
        );
        if (!updatedCustomer)
            throw new NotFoundError('Không tìm thấy khách hàng');

        return getInfoData({
            fields: SafeFields,
            object: updatedCustomer,
        });
    }

    static async deleteCustomer(customerId) {
        const deleted = await customerModel.findByIdAndDelete(customerId);
        if (!deleted) throw new NotFoundError('Không tìm thấy khách hàng');
        return Boolean(deleted);
    }
}

module.exports = CustomerService;
