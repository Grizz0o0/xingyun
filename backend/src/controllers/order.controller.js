'use strict';

const OrderService = require('../services/order.service.js');
const { CREATED, SuccessResponse } = require('../core/success.response');

class OrderController {
    // [GET] /order
    static async getAllOrders(req, res, next) {
        new SuccessResponse({
            message: 'Lấy danh sách đơn hàng thành công!',
            metadata: await OrderService.getAllOrders(),
        }).send(res);
    }

    // [GET] /order/:id
    static async getOrderById(req, res, next) {
        new SuccessResponse({
            message: 'Lấy thông tin đơn hàng thành công!',
            metadata: await OrderService.getOrderById(req.params.id),
        }).send(res);
    }

    // [POST] /order
    static async createOrder(req, res, next) {
        new CREATED({
            message: 'Tạo đơn hàng mới thành công!',
            metadata: await OrderService.createOrder({
                body: req.body,
                user: req.user,
            }),
        }).send(res);
    }

    // [PATCH] /order/:id
    static async updateOrder(req, res, next) {
        new SuccessResponse({
            message: 'Cập nhật đơn hàng thành công!',
            metadata: await OrderService.updateOrder({
                orderId: req.params.id,
                payload: req.body,
            }),
        }).send(res);
    }

    // [DELETE] /order/:id
    static async deleteOrder(req, res, next) {
        new SuccessResponse({
            message: 'Xóa đơn hàng thành công!',
            metadata: await OrderService.deleteOrder(req.params.id),
        }).send(res);
    }
}

module.exports = OrderController;
