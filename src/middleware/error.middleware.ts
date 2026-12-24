import type { Request, Response, NextFunction } from "express";

import { AppError } from "../utils/app-error.js";

export const globalErrorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  let error = err;

  if (!(error instanceof AppError)) {
    console.error(error);

    error = new AppError("Internal Server Error", 500);
  }

  const statusCode = error instanceof AppError ? error.statusCode : 500;

  return res.status(statusCode).json({
    success: false,
    message: error.message,
  });
};
