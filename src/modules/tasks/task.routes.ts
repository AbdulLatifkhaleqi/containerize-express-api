import { Router } from "express";

import {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
} from "./task.controller.js";

import {
  createTaskSchema,
  listTasksQuerySchema,
  updateTaskSchema,
} from "./task.validation.js";

import {
  validateBody,
  validateQuery,
} from "../../middleware/validate.middleware.js";

const router = Router();

// GET ALL TASKS
router.get("/", validateQuery(listTasksQuerySchema), getTasks);

// CREATE TASK
router.post("/", validateBody(createTaskSchema), createTask);

// GET, UPDATE AND DELETE SINGLE TASK
router
  .route("/:id")
  .get(getTaskById)
  .patch(validateBody(updateTaskSchema), updateTask)
  .delete(deleteTask);

export default router;
