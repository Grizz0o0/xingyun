'use strict';

const express = require('express');
const router = express.Router();
const OrderController = require('../controllers/order.controller');
const {
    authentication,
    authorizeRoles,
} = require('../middlewares/auth.middlewares');

// Áp dụng xác thực cho tất cả các route
router.use(authentication);

// [GET] /order - Lấy danh sách tất cả đơn hàng
router.get('/', OrderController.getAllOrders);

// [GET] /order/:id - Lấy thông tin chi tiết đơn hàng theo ID
router.get('/:id', OrderController.getOrderById);

// [POST] /order - Tạo mới một đơn hàng
router.post('/', OrderController.createOrder);

// [PATCH] /order/:id - Cập nhật thông tin đơn hàng
router.patch(
    '/:id',
    authorizeRoles('ADMIN', 'MANAGER'),
    OrderController.updateOrder
);

// [DELETE] /order/:id - Xóa đơn hàng
router.delete('/:id', authorizeRoles('ADMIN'), OrderController.deleteOrder);

module.exports = router;
