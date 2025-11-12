'use strict';

const express = require('express');
const router = express.Router();
const ProductController = require('../controllers/product.controller');
const {
    authentication,
    authorizeRoles,
} = require('../middlewares/auth.middlewares');

// Áp dụng xác thực cho tất cả các route
router.use(authentication);

// [GET] /product - Lấy danh sách tất cả sản phẩm
router.get('/', ProductController.getAllProducts);

// [GET] /product/:id - Lấy thông tin chi tiết sản phẩm theo ID
router.get('/:id', ProductController.getProductById);

// [POST] /product - Tạo mới một sản phẩm
router.post('/', ProductController.createProduct);

// [PATCH] /product/:id - Cập nhật thông tin sản phẩm
router.patch('/:id', ProductController.updateProduct);

// [DELETE] /product/:id - Xóa sản phẩm
router.delete('/:id', ProductController.deleteProduct);

module.exports = router;
