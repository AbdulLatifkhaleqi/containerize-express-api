"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTask = exports.updateTask = exports.getTaskById = exports.getTasks = exports.createTask = void 0;
const mongoose_1 = require("mongoose");
const app_error_js_1 = require("../../utils/app-error.js");
const task_service_js_1 = require("./task.service.js");
const validateTaskId = (id) => {
    if (!(0, mongoose_1.isValidObjectId)(id)) {
        throw new app_error_js_1.AppError("Invalid task ID", 400);
    }
};
// CREATE
const createTask = async (req, res) => {
    const task = await (0, task_service_js_1.createTaskService)(req.body);
    return res.status(201).json({
        success: true,
        data: task,
    });
};
exports.createTask = createTask;
// GET ALL
const getTasks = async (_req, res) => {
    const result = await (0, task_service_js_1.getTasksService)(res.locals.validatedQuery);
    return res.status(200).json({
        success: true,
        ...result,
    });
};
exports.getTasks = getTasks;
// GET SINGLE
const getTaskById = async (req, res) => {
    validateTaskId(req.params.id);
    const task = await (0, task_service_js_1.getTaskByIdService)(req.params.id);
    return res.status(200).json({
        success: true,
        data: task,
    });
};
exports.getTaskById = getTaskById;
// UPDATE
const updateTask = async (req, res) => {
    validateTaskId(req.params.id);
    const task = await (0, task_service_js_1.updateTaskService)(req.params.id, req.body);
    return res.status(200).json({
        success: true,
        data: task,
    });
};
exports.updateTask = updateTask;
// DELETE
const deleteTask = async (req, res) => {
    validateTaskId(req.params.id);
    await (0, task_service_js_1.deleteTaskService)(req.params.id);
    return res.status(200).json({
        success: true,
        message: "Task deleted successfully",
    });
};
exports.deleteTask = deleteTask;
