require('dotenv/config');
const { RoleUser } = require('../constants/users.constants');
const { BadRequestError } = require('../core/error.response');
const userModel = require('../models/user.model'); // giả sử bạn export model Mongoose ở đây
const { hashPassword } = require('../utils/password.utils');

const initAdminAccount = async () => {
    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;
    const adminName = process.env.ADMIN_NAME;
    const adminPhone = process.env.ADMIN_PHONE;
    if (!adminEmail || !adminPassword) return;

    const existingAdmin = await userModel.findOne({
        email: adminEmail,
    });
    if (!existingAdmin) {
        const hashedPassword = await hashPassword(adminPassword);
        const newAdmin = await userModel.create({
            username: adminName,
            password: hashedPassword,
            role: RoleUser.ADMIN,
            email: adminEmail,
            phone: adminPhone,
        });
        if (!newAdmin)
            throw new BadRequestError('Failed to create admin account');
        console.log('Admin account initialized');
    } else {
        console.log('Admin already exists');
    }
};

module.exports = { initAdminAccount };
