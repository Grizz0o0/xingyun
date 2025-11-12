'use strict';

const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const {
    authorizeRoles,
    authentication,
} = require('../middlewares/auth.middlewares');

router.use(authentication);

// Chỉ admin mới được xem danh sách và xóa người dùng
router.get('/', authorizeRoles('ADMIN'), userController.getAllUsers);
router.delete('/:id', authorizeRoles('ADMIN'), userController.deleteUser);

// Mọi user đều có thể xem hoặc update chính họ
router.get('/:id', userController.getUserById);
router.patch('/:id', userController.updateUser);

// Admin update user (thay đổi role, trạng thái,...)
router.patch(
    '/admin/:id',
    authorizeRoles('ADMIN'),
    userController.adminUpdateUser
);

router.patch('/change-password/:id', userController.changePassword);

module.exports = router;
