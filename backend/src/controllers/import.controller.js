'use strict';

const ImportService = require('../services/import.service.js');
const { CREATED, SuccessResponse } = require('../core/success.response');

class ImportController {
    // [GET] /import
    static async getAllImports(req, res, next) {
        new SuccessResponse({
            message: 'Lấy danh sách phiếu nhập thành công!',
            metadata: await ImportService.getAllImports(),
        }).send(res);
    }

    // [GET] /import/:id
    static async getImportById(req, res, next) {
        new SuccessResponse({
            message: 'Lấy thông tin phiếu nhập thành công!',
            metadata: await ImportService.getImportById(req.params.id),
        }).send(res);
    }

    // [POST] /import
    static async createImport(req, res, next) {
        new CREATED({
            message: 'Tạo phiếu nhập mới thành công!',
            metadata: await ImportService.createImport({
                body: req.body,
                user: req.user,
            }),
        }).send(res);
    }

    // [PATCH] /import/:id
    static async updateImport(req, res, next) {
        new SuccessResponse({
            message: 'Cập nhật phiếu nhập thành công!',
            metadata: await ImportService.updateImport({
                importId: req.params.id,
                payload: req.body,
            }),
        }).send(res);
    }

    // [DELETE] /import/:id
    static async deleteImport(req, res, next) {
        new SuccessResponse({
            message: 'Xóa phiếu nhập thành công!',
            metadata: await ImportService.deleteImport(req.params.id),
        }).send(res);
    }
}

module.exports = ImportController;
