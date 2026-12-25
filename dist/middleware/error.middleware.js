"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.globalErrorHandler = void 0;
const app_error_js_1 = require("../utils/app-error.js");
const globalErrorHandler = (err, _req, res, _next) => {
    let error = err;
    if (!(error instanceof app_error_js_1.AppError)) {
        console.error(error);
        error = new app_error_js_1.AppError("Internal Server Error", 500);
    }
    const statusCode = error instanceof app_error_js_1.AppError ? error.statusCode : 500;
    return res.status(statusCode).json({
        success: false,
        message: error.message,
    });
};
exports.globalErrorHandler = globalErrorHandler;
