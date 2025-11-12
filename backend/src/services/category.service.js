'use strict';

const categoryModel = require('../models/category.model');
const { BadRequestError, NotFoundError } = require('../core/error.response');
const { getInfoData } = require('../utils/object.utils');
const {
    filterObject,
    getInvalidFields,
    removeEmptyFields,
} = require('../utils/filter.utils');

class CategoryService {
    static async getAllCategories() {
        return await categoryModel.find().lean();
    }

    static async getCategoryById(categoryId) {
        const category = await categoryModel.findById(categoryId).lean();
        if (!category) throw new NotFoundError('Category not found');
        return category;
    }

    static async createCategory(payload) {
        const cleanedPayload = removeEmptyFields(payload);
        const newCategory = await categoryModel.create(cleanedPayload);

        return getInfoData({
            fields: ['_id', 'name', 'description'],
            object: newCategory,
        });
    }

    static async updateCategory(categoryId, payload) {
        const { name, description } = payload;
        if (!name && !description)
            throw new BadRequestError('Không có dữ liệu hợp lệ để cập nhật');

        const updatedCategory = await categoryModel.findByIdAndUpdate(
            categoryId,
            { name, description },
            { new: true, runValidators: true }
        );
        if (!updatedCategory)
            throw new NotFoundError('Không tìm thấy danh mục');

        return updatedCategory;
    }

    static async deleteCategory(categoryId) {
        const deleted = await categoryModel.findByIdAndDelete(categoryId);
        if (!deleted) throw new NotFoundError('Category not found');
        return Boolean(deleted);
    }
}

module.exports = CategoryService;
