const express = require('express');
const { apiKey } = require('../utils/checkAuth');
const router = express.Router();

router.use(apiKey);

router.use('/', require('./access.router'));
router.use('/users', require('./user.router'));
router.use('/categories', require('./category.router'));
router.use('/suppliers', require('./supplier.router'));
router.use('/customers', require('./customer.router'));
router.use('/products', require('./product.router'));
router.use('/orders', require('./order.router'));
router.use('/imports', require('./import.router'));
router.use('/inventory', require('./inventoryLog.router'));

module.exports = router;
