'use strict';

// Lọc object chỉ giữ lại các field hợp lệ
function filterObject(obj = {}, allowedFields = []) {
    const filtered = {};
    for (const key in obj) {
        if (allowedFields.includes(key)) {
            filtered[key] = obj[key];
        }
    }
    return filtered;
}

// Loại bỏ các field bị cấm (ví dụ: password, role, _id)
function removeFields(obj = {}, forbiddenFields = []) {
    const cloned = { ...obj };
    for (const field of forbiddenFields) {
        delete cloned[field];
    }
    return cloned;
}

//So sánh 2 object chỉ dựa trên các field được chỉ định
function isEqualByFields(obj1 = {}, obj2 = {}, fields = []) {
    return fields.every((field) => obj1[field] === obj2[field]);
}

//Kiểm tra xem object có chứa field không hợp lệ
function getInvalidFields(obj = {}, allowedFields = []) {
    return Object.keys(obj).filter((key) => !allowedFields.includes(key));
}

// Lọc các field không rỗng, không undefined, không null
function removeEmptyFields(obj = {}) {
    const filtered = {};
    Object.entries(obj).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
            filtered[key] = value;
        }
    });
    return filtered;
}

module.exports = {
    filterObject,
    removeFields,
    isEqualByFields,
    getInvalidFields,
    removeEmptyFields,
};
