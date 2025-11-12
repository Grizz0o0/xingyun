'use strict';

const CategoryService = require('../services/category.service');
const { OK, CREATED, SuccessResponse } = require('../core/success.response');

class CategoryController {
    // [GET] /categories
    getAllCategories = async (req, res, next) => {
        new SuccessResponse({
            message: 'Lấy danh sách danh mục thành công!',
            metadata: await CategoryService.getAllCategories(),
        }).send(res);
    };

    // [GET] /categories/:id
    getCategoryById = async (req, res, next) => {
        new SuccessResponse({
            message: 'Lấy thông tin danh mục thành công!',
            metadata: await CategoryService.getCategoryById(req.params.id),
        }).send(res);
    };

    // [POST] /categories
    createCategory = async (req, res, next) => {
        new CREATED({
            message: 'Tạo danh mục mới thành công!',
            metadata: await CategoryService.createCategory(req.body),
        }).send(res);
    };

    // [PUT] /categories/:id
    updateCategory = async (req, res, next) => {
        new SuccessResponse({
            message: 'Cập nhật danh mục thành công!',
            metadata: await CategoryService.updateCategory(
                req.params.id,
                req.body
            ),
        }).send(res);
    };

    // [DELETE] /categories/:id
    deleteCategory = async (req, res, next) => {
        new SuccessResponse({
            message: 'Xóa danh mục thành công!',
            metadata: await CategoryService.deleteCategory(req.params.id),
        }).send(res);
    };
}

module.exports = new CategoryController();
