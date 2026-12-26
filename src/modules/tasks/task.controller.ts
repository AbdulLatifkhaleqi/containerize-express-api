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
export const getTasks = async (req: Request, res: Response) => {
  // 1. Read pagination parameters
  const page = Math.max(1, Number(req.query.page) || 1);

  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 10));

  // 2. Calculate skip
  const skip = (page - 1) * limit;

  // 3. Build filter
  const filter: { completed?: boolean } = {};

  if (req.query.completed === "true") {
    filter.completed = true;
  } else if (req.query.completed === "false") {
    filter.completed = false;
  }

  // 4. Read sorting direction
  const sortOrder = req.query.sort === "asc" ? 1 : -1;

  // 5. Execute database queries
  const [tasks, totalTasks] = await Promise.all([
    TaskModel.find(filter)
      .sort({ createdAt: sortOrder, _id: sortOrder })
      .skip(skip)
      .limit(limit),

    TaskModel.countDocuments(filter),
  ]);

  // 6. Calculate pagination metadata
  const totalPages = Math.ceil(totalTasks / limit);

  return res.status(200).json({
    success: true,
    results: tasks.length,
    pagination: {
      currentPage: page,
      limit,
      totalTasks,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    },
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
