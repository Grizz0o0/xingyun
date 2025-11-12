'use strict';

const express = require('express');
const router = express.Router();
const ImportController = require('../controllers/import.controller.js');
const {
    authentication,
    authorizeRoles,
} = require('../middlewares/auth.middlewares.js');

router.use(authentication);

// [GET] /import - Lấy danh sách phiếu nhập (ADMIN, MANAGER)
router.get(
    '/',
    authorizeRoles('ADMIN', 'MANAGER'),
    ImportController.getAllImports
);

// [GET] /import/:id - Lấy chi tiết phiếu nhập theo ID (ADMIN, MANAGER)
router.get(
    '/:id',
    authorizeRoles('ADMIN', 'MANAGER'),
    ImportController.getImportById
);

// [POST] /import - Tạo phiếu nhập mới (ADMIN, MANAGER)
router.post(
    '/',
    authorizeRoles('ADMIN', 'MANAGER'),
    ImportController.createImport
);

// [PATCH] /import - Cập nhật phiếu nhập mới (ADMIN, MANAGER)
router.patch(
    '/:id',
    authorizeRoles('ADMIN', 'MANAGER'),
    ImportController.updateImport
);

// [DELETE] /import/:id - Xóa phiếu nhập (chỉ ADMIN)
router.delete('/:id', authorizeRoles('ADMIN'), ImportController.deleteImport);

module.exports = router;
