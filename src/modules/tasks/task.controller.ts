import type { Request, Response } from "express";
import { isValidObjectId } from "mongoose";

import { AppError } from "../../utils/app-error.js";

import type {
  CreateTaskInput,
  ListTasksQuery,
  UpdateTaskInput,
} from "./task.validation.js";

import {
  createTaskService,
  getTasksService,
  getTaskByIdService,
  updateTaskService,
  deleteTaskService,
} from "./task.service.js";

const validateTaskId = (id: string): void => {
  if (!isValidObjectId(id)) {
    throw new AppError("Invalid task ID", 400);
  }
};

// CREATE
export const createTask = async (
  req: Request<{}, {}, CreateTaskInput>,
  res: Response,
) => {
  const task = await createTaskService(req.body);

  return res.status(201).json({
    success: true,
    data: task,
  });
};

// GET ALL
export const getTasks = async (
  _req: Request,
  res: Response<any, { validatedQuery: ListTasksQuery }>,
) => {
  const result = await getTasksService(res.locals.validatedQuery);

  return res.status(200).json({
    success: true,
    ...result,
  });
};

// GET SINGLE
export const getTaskById = async (
  req: Request<{ id: string }>,
  res: Response,
) => {
  validateTaskId(req.params.id);

  const task = await getTaskByIdService(req.params.id);

  return res.status(200).json({
    success: true,
    data: task,
  });
};

// UPDATE
export const updateTask = async (
  req: Request<{ id: string }, {}, UpdateTaskInput>,
  res: Response,
) => {
  validateTaskId(req.params.id);

  const task = await updateTaskService(req.params.id, req.body);

  return res.status(200).json({
    success: true,
    data: task,
  });
};

// DELETE
export const deleteTask = async (
  req: Request<{ id: string }>,
  res: Response,
) => {
  validateTaskId(req.params.id);

  await deleteTaskService(req.params.id);

  return res.status(200).json({
    success: true,
    message: "Task deleted successfully",
  });
};
