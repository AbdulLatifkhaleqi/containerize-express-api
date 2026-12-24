"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateTaskSchema = exports.createTaskSchema = void 0;
const zod_1 = require("zod");
exports.createTaskSchema = zod_1.z.object({
    title: zod_1.z
        .string()
        .trim()
        .min(3, "Title must contain at least 3 characters")
        .max(100, "Title cannot exceed 100 characters"),
    description: zod_1.z
        .string()
        .trim()
        .max(500, "Description cannot exceed 500 characters")
        .optional(),
});
exports.updateTaskSchema = zod_1.z
    .object({
    title: zod_1.z.string().trim().min(3).max(100).optional(),
    description: zod_1.z.string().trim().max(500).optional(),
    completed: zod_1.z.boolean().optional(),
})
    .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
});
