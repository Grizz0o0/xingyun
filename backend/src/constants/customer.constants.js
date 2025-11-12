'use strict';

// Các field an toàn khi trả về client
const SafeFields = [
    '_id',
    'name',
    'email',
    'phone',
    'address',
    'companyName',
    'taxCode',
    'customerType',
    'createdBy',
    'active',
];

module.exports = {
    SafeFields,
};
