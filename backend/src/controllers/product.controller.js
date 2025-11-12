'use strict';

const ProductService = require('../services/product.service');
const { OK, CREATED } = require('../core/success.response');

class ProductController {
    createProduct = async (req, res, next) => {
        new CREATED({
            message: 'Tạo sản phẩm thành công!',
            metadata: await ProductService.createProduct(req.body),
        }).send(res);
    };

    getAllProducts = async (req, res, next) => {
        new OK({
            message: 'Lấy danh sách sản phẩm thành công!',
            metadata: await ProductService.getAllProducts(),
        }).send(res);
    };

    getProductById = async (req, res, next) => {
        new OK({
            message: 'Lấy thông tin sản phẩm thành công!',
            metadata: await ProductService.getProductById(req.params.id),
        }).send(res);
    };

    updateProduct = async (req, res, next) => {
        new OK({
            message: 'Cập nhật sản phẩm thành công!',
            metadata: await ProductService.updateProduct(
                req.params.id,
                req.body
            ),
        }).send(res);
    };

    deleteProduct = async (req, res, next) => {
        new OK({
            message: 'Xóa sản phẩm thành công!',
            metadata: await ProductService.deleteProduct(req.params.id),
        }).send(res);
    };
}

module.exports = new ProductController();
