"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const morgan_1 = __importDefault(require("morgan"));
const task_routes_js_1 = __importDefault(require("./modules/tasks/task.routes.js"));
const not_found_middleware_js_1 = require("./middleware/not-found.middleware.js");
const error_middleware_js_1 = require("./middleware/error.middleware.js");
const app = (0, express_1.default)();
// Request Logging
app.use((0, morgan_1.default)("dev"));
app.use(express_1.default.json());
// Health Check
app.get("/health", (_req, res) => {
    res.status(200).json({
        success: true,
        message: "API is healthy",
    });
});
// Routes
app.use("/api/v1/tasks", task_routes_js_1.default);
// 404 Handler
app.use(not_found_middleware_js_1.notFound);
// Global Error Handler
app.use(error_middleware_js_1.globalErrorHandler);
exports.default = app;
