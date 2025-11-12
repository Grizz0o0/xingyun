const bcrypt = require('bcrypt');
const SALT_ROUNDS = 10;

const hashPassword = async (plain) => await bcrypt.hash(plain, SALT_ROUNDS);
const comparePassword = async (plain, hashed) =>
    await bcrypt.compare(plain, hashed);

module.exports = { hashPassword, comparePassword };
