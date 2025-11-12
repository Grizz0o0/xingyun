'use strict';

// Các field an toàn khi trả về client
const SafeFields = [
    '_id',
    'name',
    'sku',
    'price',
    'costPrice',
    'stock',
    'unit',
    'description',
    'image',
    'isActive',
    'categoryId',
    'supplierId',
];

module.exports = {
    SafeFields,
};
