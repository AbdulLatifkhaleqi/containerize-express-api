import express from "express";

import taskRoutes from "./modules/tasks/task.routes.js";

const app = express();

app.use(express.json());

app.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "API is healthy",
  });
});

app.use("/api/v1/tasks", taskRoutes);

export default app;
