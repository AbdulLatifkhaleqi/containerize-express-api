import type { Request, Response } from "express";
import { randomUUID } from "node:crypto";

import { tasks } from "./task.store.js";

import type { CreateTaskInput, UpdateTaskInput } from "./task.validation.js";
import { AppError } from "../../utils/app-error.js";

export const createTask = (
  req: Request<{}, {}, CreateTaskInput>,
  res: Response,
) => {
  const { title, description } = req.body;

  const task = {
    id: randomUUID(),
    title,
    description,
    completed: false,
    createdAt: new Date().toISOString(),
  };

  tasks.push(task);

  return res.status(201).json({
    success: true,
    data: task,
  });
};

export const getTasks = (_req: Request, res: Response) => {
  return res.status(200).json({
    success: true,
    data: tasks,
  });
};

export const getTaskById = (req: Request<{ id: string }>, res: Response) => {
  const task = tasks.find((item) => item.id === req.params.id);

  if (!task) {
    throw new AppError("Task not found", 404);
  }

  return res.status(200).json({
    success: true,
    data: task,
  });
};

export const updateTask = (
  req: Request<{ id: string }, {}, UpdateTaskInput>,
  res: Response,
) => {
  const task = tasks.find((item) => item.id === req.params.id);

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

export const deleteTask = (req: Request<{ id: string }>, res: Response) => {
  const taskIndex = tasks.findIndex((item) => item.id === req.params.id);

  if (taskIndex === -1) {
    return res.status(404).json({
      success: false,
      message: "Task not found",
    });
  }

  tasks.splice(taskIndex, 1);

  return res.status(200).json({
    success: true,
    message: "Task deleted successfully",
  });
};
