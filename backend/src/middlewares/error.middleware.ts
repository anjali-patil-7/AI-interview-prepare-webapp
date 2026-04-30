import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError";
import { config } from "../config/env";

export const errorMiddleware = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  // Known operational errors (AppError) — safe to send to client
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      success: false,
      message: err.message,
      data: null,
    });
    return;
  }

  // MongoDB duplicate key error (e.g., duplicate email)
  if ((err as NodeJS.ErrnoException).name === "MongoServerError") {
    res.status(409).json({
      success: false,
      message: "An account with this email already exists",
      data: null,
    });
    return;
  }

  // Unknown errors — don't leak details in production
  console.error("🔴 Unhandled error:", err);
  res.status(500).json({
    success: false,
    message:
      config.NODE_ENV === "development"
        ? err.message
        : "Something went wrong. Please try again.",
    data: null,
  });
};
