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

import { validateBody } from "../../middleware/validate.middleware.js";

///////////////////////////////////////////////////////////
/////////////////////////////////////////
const router = Router();

router
  .route("/")
  .get(getTasks)
  .post(validateBody(createTaskSchema), createTask);

router
  .route("/:id")
  .get(getTaskById)
  .patch(validateBody(updateTaskSchema), updateTask)
  .delete(deleteTask);

export default router;
