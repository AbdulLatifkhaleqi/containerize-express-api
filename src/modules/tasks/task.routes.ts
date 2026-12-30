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

router
  .route("/")
  .post(validateBody(createTaskSchema), createTask)
  .get(validateQuery(listTasksQuerySchema), getTasks);

router
  .route("/:id")
  .get(getTaskById)
  .patch(validateBody(updateTaskSchema), updateTask)
  .delete(deleteTask);

export default router;
