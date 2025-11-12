'use strict';

// Các vai trò (Role)
const RoleUser = {
    STAFF: 'STAFF',
    MANAGER: 'MANAGER',
    ADMIN: 'ADMIN',
};

// Các field an toàn khi trả về client (ẩn password, token,...)
const SafeFields = ['_id', 'username', 'email', 'phone', 'role', 'isActive'];

// Các field cho phép update khi user tự chỉnh sửa thông tin cá nhân
const SafeFieldsUpdate = ['username', 'email', 'phone'];

// Các field cho phép update bởi admin (ví dụ khóa tài khoản, thay đổi role)
const AdminUpdateFields = ['email', 'phone', 'isActive', 'role'];

// Một số field quan trọng để validate đầu vào (ví dụ khi đăng ký)
const RequiredFields = ['username', 'password', 'email'];

// Gom tất cả export ra cho tiện dùng ở service/controller khác
module.exports = {
    RoleUser,
    SafeFields,
    SafeFieldsUpdate,
    AdminUpdateFields,
    RequiredFields,
};
