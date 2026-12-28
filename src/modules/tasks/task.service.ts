import { isValidObjectId } from "mongoose";

import { AppError } from "../../utils/app-error.js";
import { TaskModel } from "./task.model.js";

import type {
  CreateTaskInput,
  ListTasksQuery,
  UpdateTaskInput,
} from "./task.validation.js";

// VALIDATE TASK ID
const validateTaskId = (id: string): void => {
  if (!isValidObjectId(id)) {
    throw new AppError("Invalid task ID", 400);
  }
};

// CREATE TASK
export const createTaskService = async (input: CreateTaskInput) => {
  return TaskModel.create(input);
};

// GET ALL TASKS
export const getTasksService = async (query: ListTasksQuery) => {
  const { page, limit, completed, sort } = query;

  const skip = (page - 1) * limit;

  const filter: { completed?: boolean } = {};

  if (completed !== undefined) {
    filter.completed = completed === "true";
  }

  const sortOrder = sort === "asc" ? 1 : -1;

  const [tasks, totalTasks] = await Promise.all([
    TaskModel.find(filter)
      .sort({
        createdAt: sortOrder,
        _id: sortOrder,
      })
      .skip(skip)
      .limit(limit),

    TaskModel.countDocuments(filter),
  ]);

  const totalPages = Math.ceil(totalTasks / limit);

  return {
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
  };
};

// GET SINGLE TASK
export const getTaskByIdService = async (id: string) => {
  validateTaskId(id);

  const task = await TaskModel.findById(id);

  if (!task) {
    throw new AppError("Task not found", 404);
  }

  return task;
};

// UPDATE TASK
export const updateTaskService = async (id: string, input: UpdateTaskInput) => {
  validateTaskId(id);

  const task = await TaskModel.findByIdAndUpdate(id, input, {
    new: true,
    runValidators: true,
  });

  if (!task) {
    throw new AppError("Task not found", 404);
  }

  return task;
};

// DELETE TASK
export const deleteTaskService = async (id: string) => {
  validateTaskId(id);

  const task = await TaskModel.findByIdAndDelete(id);

  if (!task) {
    throw new AppError("Task not found", 404);
  }

  return task;
};
