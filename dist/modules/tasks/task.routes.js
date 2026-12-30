"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const task_controller_js_1 = require("./task.controller.js");
const task_validation_js_1 = require("./task.validation.js");
const validate_middleware_js_1 = require("../../middleware/validate.middleware.js");
const router = (0, express_1.Router)();
router
    .route("/")
    .post((0, validate_middleware_js_1.validateBody)(task_validation_js_1.createTaskSchema), task_controller_js_1.createTask)
    .get((0, validate_middleware_js_1.validateQuery)(task_validation_js_1.listTasksQuerySchema), task_controller_js_1.getTasks);
router
    .route("/:id")
    .get(task_controller_js_1.getTaskById)
    .patch((0, validate_middleware_js_1.validateBody)(task_validation_js_1.updateTaskSchema), task_controller_js_1.updateTask)
    .delete(task_controller_js_1.deleteTask);
exports.default = router;
