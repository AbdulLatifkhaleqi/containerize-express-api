"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTask = exports.updateTask = exports.getTaskById = exports.getTasks = exports.createTask = void 0;
const node_crypto_1 = require("node:crypto");
const task_store_js_1 = require("./task.store.js");
const createTask = (req, res) => {
    const { title, description } = req.body;
    const task = {
        id: (0, node_crypto_1.randomUUID)(),
        title,
        description,
        completed: false,
        createdAt: new Date().toISOString(),
    };
    task_store_js_1.tasks.push(task);
    return res.status(201).json({
        success: true,
        data: task,
    });
};
exports.createTask = createTask;
const getTasks = (_req, res) => {
    return res.status(200).json({
        success: true,
        data: task_store_js_1.tasks,
    });
};
exports.getTasks = getTasks;
const getTaskById = (req, res) => {
    const task = task_store_js_1.tasks.find((item) => item.id === req.params.id);
    if (!task) {
        return res.status(404).json({
            success: false,
            message: "Task not found",
        });
    }
    return res.status(200).json({
        success: true,
        data: task,
    });
};
exports.getTaskById = getTaskById;
const updateTask = (req, res) => {
    const task = task_store_js_1.tasks.find((item) => item.id === req.params.id);
    if (!task) {
        return res.status(404).json({
            success: false,
            message: "Task not found",
        });
    }
    Object.assign(task, req.body);
    return res.status(200).json({
        success: true,
        data: task,
    });
};
exports.updateTask = updateTask;
const deleteTask = (req, res) => {
    const taskIndex = task_store_js_1.tasks.findIndex((item) => item.id === req.params.id);
    if (taskIndex === -1) {
        return res.status(404).json({
            success: false,
            message: "Task not found",
        });
    }
    task_store_js_1.tasks.splice(taskIndex, 1);
    return res.status(200).json({
        success: true,
        message: "Task deleted successfully",
    });
};
exports.deleteTask = deleteTask;
