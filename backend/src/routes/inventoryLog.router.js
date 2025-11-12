'use strict';

const express = require('express');
const router = express.Router();
const InventoryLogController = require('../controllers/inventoryLog.controller');
const {
    authentication,
    authorizeRoles,
} = require('../middlewares/auth.middlewares');

// Áp dụng xác thực cho tất cả các route
router.use(authentication);

// [GET]  - Lấy danh sách nhật ký kho
router.get('/', InventoryLogController.getAllInventoryLog);

// [GET] /:id - Lấy chi tiết nhật ký kho theo ID
router.get('/:id', InventoryLogController.getInventoryLogById);

// [POST]  - Tạo mới một nhật ký kho (chỉ ADMIN, MANAGER)
router.post(
    '/',
    authorizeRoles('ADMIN', 'MANAGER'),
    InventoryLogController.createInventoryLog
);

// [PATCH] /:id - Cập nhật nhật ký kho (chỉ ADMIN)
router.patch(
    '/:id',
    authorizeRoles('ADMIN'),
    InventoryLogController.updateInventoryLog
);

// [DELETE] /:id - Xóa nhật ký kho (chỉ ADMIN)
router.delete(
    '/:id',
    authorizeRoles('ADMIN'),
    InventoryLogController.deleteInventoryLog
);

module.exports = router;
