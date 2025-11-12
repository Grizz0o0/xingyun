'use strict';

const InventoryLogService = require('../services/inventory.service');
const { CREATED, SuccessResponse } = require('../core/success.response');

class InventoryLogController {
    // [GET]
    static async getAllInventoryLog(req, res, next) {
        new SuccessResponse({
            message: 'Lấy danh sách nhật ký kho thành công!',
            metadata: await InventoryLogService.getAllInventoryLog(),
        }).send(res);
    }

    // [GET] /:id
    static async getInventoryLogById(req, res, next) {
        new SuccessResponse({
            message: 'Lấy thông tin nhật ký kho thành công!',
            metadata: await InventoryLogService.getInventoryLogById(
                req.params.id
            ),
        }).send(res);
    }

    // [POST]
    static async createInventoryLog(req, res, next) {
        new CREATED({
            message: 'Tạo nhật ký kho mới thành công!',
            metadata: await InventoryLogService.createInventoryLog(req.body),
        }).send(res);
    }

    // [PATCH] /:id
    static async updateInventoryLog(req, res, next) {
        new SuccessResponse({
            message: 'Cập nhật nhật ký kho thành công!',
            metadata: await InventoryLogService.updateInventoryLog({
                inventoryId: req.params.id,
                payload: req.body,
            }),
        }).send(res);
    }

    // [DELETE] /:id
    static async deleteInventoryLog(req, res, next) {
        new SuccessResponse({
            message: 'Xóa nhật ký kho thành công!',
            metadata: await InventoryLogService.deleteInventoryLog(
                req.params.id
            ),
        }).send(res);
    }
}

module.exports = InventoryLogController;
