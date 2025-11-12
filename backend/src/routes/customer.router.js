'use strict';

const express = require('express');
const router = express.Router();
const CustomerController = require('../controllers/customer.controller');
const {
    authentication,
    authorizeRoles,
} = require('../middlewares/auth.middlewares');

// Áp dụng xác thực cho tất cả các route
router.use(authentication);
// [GET] /customer - Lấy danh sách tất cả khách hàng
router.get('/', CustomerController.getAllCustomers);

// [GET] /customer/:id - Lấy thông tin chi tiết khách hàng theo ID
router.get('/:id', CustomerController.getCustomerById);

// [POST] /customer - Tạo mới một khách hàng
router.post(
    '/',
    authorizeRoles('ADMIN', 'MANAGER'),
    CustomerController.createCustomer
);

// [PATCH] /customer/:id - Cập nhật thông tin khách hàng
router.patch(
    '/:id',
    authorizeRoles('ADMIN', 'MANAGER'),
    CustomerController.updateCustomer
);

// [DELETE] /customer/:id - Xóa khách hàng
router.delete(
    '/:id',
    authorizeRoles('ADMIN'),
    CustomerController.deleteCustomer
);

module.exports = router;
