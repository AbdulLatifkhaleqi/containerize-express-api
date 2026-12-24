import express from "express";
import morgan from "morgan";

import taskRoutes from "./modules/tasks/task.routes.js";

import { notFound } from "./middleware/not-found.middleware.js";
import { globalErrorHandler } from "./middleware/error.middleware.js";

const app = express();

// Request Logging
app.use(morgan("dev"));
app.use(express.json());

// Health Check
app.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "API is healthy",
  });
});

// Routes
app.use("/api/v1/tasks", taskRoutes);

// 404 Handler
app.use(notFound);

// Global Error Handler
app.use(globalErrorHandler);

export default app;
