import type { Request, Response } from "express";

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

// CREATE TASK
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

// GET ALL TASKS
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

// GET SINGLE TASK
export const getTaskById = async (
  req: Request<{ id: string }>,
  res: Response,
) => {
  const task = await getTaskByIdService(req.params.id);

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
  const task = await updateTaskService(req.params.id, req.body);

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
  await deleteTaskService(req.params.id);

  return res.status(200).json({
    success: true,
    message: "Task deleted successfully",
  });
};
