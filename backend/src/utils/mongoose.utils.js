const { Types, isValidObjectId: mongooseIsValidObjectId } = require('mongoose');

const convertToObjectIdMongodb = (id) => new Types.ObjectId(id);

const isValidObjectId = (id) => mongooseIsValidObjectId(id);

module.exports = {
    convertToObjectIdMongodb,
    isValidObjectId,
};
