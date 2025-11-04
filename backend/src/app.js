require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const helmet = require('helmet');
const compress = require('compression');
const app = express();

//init middlewares
app.use(morgan('dev'));
app.use(helmet());
app.use(compress());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//init routes
app.use('/v1/api', require('./routes'));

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
