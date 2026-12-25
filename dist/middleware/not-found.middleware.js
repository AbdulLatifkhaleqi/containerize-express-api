"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notFound = void 0;
const app_error_js_1 = require("../utils/app-error.js");
const notFound = (req, _res, next) => {
    next(new app_error_js_1.AppError(`Route ${req.originalUrl} not found`, 404));
};
exports.notFound = notFound;
