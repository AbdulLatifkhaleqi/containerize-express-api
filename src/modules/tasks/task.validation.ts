import { z } from "zod";

// CREATE TASK
export const createTaskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Title must contain at least 3 characters")
    .max(100, "Title cannot exceed 100 characters"),

  description: z
    .string()
    .trim()
    .max(500, "Description cannot exceed 500 characters")
    .optional(),
});

// UPDATE TASK
export const updateTaskSchema = z
  .object({
    title: z.string().trim().min(3).max(100).optional(),

    description: z.string().trim().max(500).optional(),

    completed: z.boolean().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });

// LIST TASKS
export const listTasksQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),

  limit: z.coerce.number().int().min(1).max(100).default(10),

  completed: z.enum(["true", "false"]).optional(),

  sort: z.enum(["asc", "desc"]).default("desc"),
});

// TYPES
export type CreateTaskInput = z.infer<typeof createTaskSchema>;

export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;

export type ListTasksQuery = z.infer<typeof listTasksQuerySchema>;
