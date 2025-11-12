'use strict';

const CustomerService = require('../services/customer.service');
const { CREATED, SuccessResponse } = require('../core/success.response');

class CustomerController {
    // [GET] /customer
    static async getAllCustomers(req, res, next) {
        new SuccessResponse({
            message: 'Lấy danh sách khách hàng thành công!',
            metadata: await CustomerService.getAllCustomers(),
        }).send(res);
    }

    // [GET] /customer/:id
    static async getCustomerById(req, res, next) {
        new SuccessResponse({
            message: 'Lấy thông tin khách hàng thành công!',
            metadata: await CustomerService.getCustomerById(req.params.id),
        }).send(res);
    }

    // [POST] /customer
    static async createCustomer(req, res, next) {
        new CREATED({
            message: 'Tạo khách hàng mới thành công!',
            metadata: await CustomerService.createCustomer({
                payload: req.body,
                user: req.user,
            }),
        }).send(res);
    }

    // [PATCH] /customer/:id
    static async updateCustomer(req, res, next) {
        new SuccessResponse({
            message: 'Cập nhật thông tin khách hàng thành công!',
            metadata: await CustomerService.updateCustomer({
                customerId: req.params.id,
                payload: req.body,
            }),
        }).send(res);
    }

    // [DELETE] /customer/:id
    static async deleteCustomer(req, res, next) {
        new SuccessResponse({
            message: 'Xóa khách hàng thành công!',
            metadata: await CustomerService.deleteCustomer(req.params.id),
        }).send(res);
    }
}

module.exports = CustomerController;
