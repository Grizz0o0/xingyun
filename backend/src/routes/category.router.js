'use strict';

const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/category.controller');
const {
    authentication,
    authorizeRoles,
} = require('../middlewares/auth.middlewares');

router.use(authentication);
router.get('/:id', categoryController.getCategoryById);

router.get(
    '/',
    authorizeRoles('ADMIN', 'MANAGER'),
    categoryController.getAllCategories
);
router.post(
    '/',
    authorizeRoles('ADMIN', 'MANAGER'),
    categoryController.createCategory
);
router.patch(
    '/:id',
    authorizeRoles('ADMIN', 'MANAGER'),
    categoryController.updateCategory
);
router.delete(
    '/:id',
    authorizeRoles('ADMIN', 'MANAGER'),
    categoryController.deleteCategory
);

module.exports = router;
