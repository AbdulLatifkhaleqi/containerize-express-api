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
import { getTasksService } from "./task.service.js";

///////////////////////////////////////////////////////////
/////////////////////////////////////////
const router = Router();

router.route("/").post(validateBody(createTaskSchema), createTask);

router
  .route("/:id")
  .get(getTaskById)
  .patch(validateBody(updateTaskSchema), updateTask)
  .delete(deleteTask);

router.get("/", validateQuery(listTasksQuerySchema), getTasksService);

export default router;
