'use strict';

const SupplierService = require('../services/supplier.service');
const { OK, CREATED, SuccessResponse } = require('../core/success.response');

class SupplierController {
    // [GET] /supplier
    getAllSupplier = async (req, res, next) => {
        new SuccessResponse({
            message: 'Lấy danh sách nhà cung cấp thành công!',
            metadata: await SupplierService.getAllSupplier(),
        }).send(res);
    };

    // [GET] /supplier/:id
    getSupplierById = async (req, res, next) => {
        new SuccessResponse({
            message: 'Lấy thông tin nhà cung cấp thành công!',
            metadata: await SupplierService.getSupplierById(req.params.id),
        }).send(res);
    };

    // [POST] /supplier
    createSupplier = async (req, res, next) => {
        new CREATED({
            message: 'Tạo nhà cung cấp mới thành công!',
            metadata: await SupplierService.createSupplier(req.body),
        }).send(res);
    };

    // [PUT] /supplier/:id
    updateSupplier = async (req, res, next) => {
        new SuccessResponse({
            message: 'Cập nhật nhà cung cấp thành công!',
            metadata: await SupplierService.updateSupplier(
                req.params.id,
                req.body
            ),
        }).send(res);
    };

    // [DELETE] /supplier/:id
    deleteSupplier = async (req, res, next) => {
        new SuccessResponse({
            message: 'Xóa nhà cung cấp thành công!',
            metadata: await SupplierService.deleteSupplier(req.params.id),
        }).send(res);
    };
}

module.exports = new SupplierController();
