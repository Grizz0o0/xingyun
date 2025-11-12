require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const helmet = require('helmet');
const compress = require('compression');
const { initAdminAccount } = require('../src/services/initAdmin.service');
const app = express();

//init middlewares
app.use(morgan('dev'));
app.use(helmet());
app.use(compress());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// init admin account
(async function init() {
    await initAdminAccount();
})();

//init routes
app.use('/', require('./routes/index'));

//handle error
app.use((req, res, next) => {
    const err = new Error('Not Found');
    err.statusCode = 404;
    next(err);
});

app.use((error, req, res, next) => {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({
        statusCode: 'error',
        code: statusCode,
        message: error.message,
        stack: error.stack,
    });
});

module.exports = app;
