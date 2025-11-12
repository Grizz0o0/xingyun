const _ = require('lodash');
const { Types } = require('mongoose');

const convertToObjectIdMongodb = (id) => new Types.ObjectId(id);
const getInfoData = ({ fields = [], object = {} }) => {
    return _.pick(object, fields);
};

const omitInfoData = ({ fields = [], object = {} }) => {
    return _.omit(object, fields);
};

//['a','b'] => {a: 1, b: 1}
const getSelectData = (select) => {
    return Object.fromEntries(select.map((e) => [e, 1]));
};

//['a','b'] => {a: 0, b: 0}
const unSelectData = (select) => {
    return Object.fromEntries(select.map((e) => [e, 0]));
};

// { a: 1, b: undefined, c: 3 } => { a: 1, c: 3 }
const cleanUndefined = (data) => {
    return Object.fromEntries(
        Object.entries(data).filter(
            ([_, value]) => value !== undefined && value !== null
        )
    );
};

const deepCleanUndefined = (obj) => {
    if (Array.isArray(obj)) {
        return obj
            .map(deepCleanUndefined)
            .filter((item) => item !== undefined && item !== null);
    } else if (obj && typeof obj === 'object' && obj !== null) {
        return Object.fromEntries(
            Object.entries(obj)
                .filter(([_, v]) => v !== undefined && v !== null)
                .map(([k, v]) => [k, deepCleanUndefined(v)])
        );
    }
    return obj;
};

module.exports = {
    getInfoData,
    omitInfoData,
    getSelectData,
    unSelectData,
    cleanUndefined,
    deepCleanUndefined,
};
