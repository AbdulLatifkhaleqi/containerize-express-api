import type { Request, Response } from "express";
import { isValidObjectId } from "mongoose";

import { TaskModel } from "./task.model.js";
import type { CreateTaskInput, UpdateTaskInput } from "./task.validation.js";
import { AppError } from "../../utils/app-error.js";

// Validate MongoDB ObjectId
const validateTaskId = (id: string): void => {
  if (!isValidObjectId(id)) {
    throw new AppError("Invalid task ID", 400);
  }
};

// CREATE TASK
export const createTask = async (
  req: Request<{}, {}, CreateTaskInput>,
  res: Response,
) => {
  const task = await TaskModel.create(req.body);

  return res.status(201).json({
    success: true,
    data: task,
  });
};

// GET ALL TASKS
export const getTasks = async (_req: Request, res: Response) => {
  const tasks = await TaskModel.find().sort({
    createdAt: -1,
  });

  return res.status(200).json({
    success: true,
    results: tasks.length,
    data: tasks,
  });
};

// GET SINGLE TASK
export const getTaskById = async (
  req: Request<{ id: string }>,
  res: Response,
) => {
  validateTaskId(req.params.id);

  const task = await TaskModel.findById(req.params.id);

  if (!task) {
    throw new AppError("Task not found", 404);
  }

  return res.status(200).json({
    success: true,
    data: task,
  });
};

// UPDATE TASK
export const updateTask = async (
  req: Request<{ id: string }, {}, UpdateTaskInput>,
  res: Response,
) => {
  validateTaskId(req.params.id);

  const task = await TaskModel.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!task) {
    throw new AppError("Task not found", 404);
  }

  return res.status(200).json({
    success: true,
    data: task,
  });
};

// DELETE TASK
export const deleteTask = async (
  req: Request<{ id: string }>,
  res: Response,
) => {
  validateTaskId(req.params.id);

  const task = await TaskModel.findByIdAndDelete(req.params.id);

  if (!task) {
    throw new AppError("Task not found", 404);
  }

  return res.status(200).json({
    success: true,
    message: "Task deleted successfully",
  });
};
