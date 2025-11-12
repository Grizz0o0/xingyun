'use strict';

const express = require('express');
const router = express.Router();
const supplierController = require('../controllers/supplier.controller');
const {
    authentication,
    authorizeRoles,
} = require('../middlewares/auth.middlewares');

router.use(authentication);
router.get('/:id', supplierController.getSupplierById);

router.get(
    '/',
    authorizeRoles('ADMIN', 'MANAGER'),
    supplierController.getAllSupplier
);
router.post(
    '/',
    authorizeRoles('ADMIN', 'MANAGER'),
    supplierController.createSupplier
);
router.patch(
    '/:id',
    authorizeRoles('ADMIN', 'MANAGER'),
    supplierController.updateSupplier
);
router.delete(
    '/:id',
    authorizeRoles('ADMIN', 'MANAGER'),
    supplierController.deleteSupplier
);

module.exports = router;
