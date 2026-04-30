import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { config } from "../config/env";
import { AppError } from "../utils/AppError";
import { JwtPayload } from "../types/user.types";

// Extend Express Request to carry userId after verification
export interface AuthRequest extends Request {
  userId?: string;
}

export const protect = (
  req: AuthRequest,
  _res: Response,
  next: NextFunction
): void => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new AppError("No token provided. Please log in.", 401);
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, config.JWT_SECRET) as JwtPayload;

    req.userId = decoded.id;
    next();
  } catch (err) {
    if (err instanceof jwt.JsonWebTokenError) {
      next(new AppError("Invalid token. Please log in again.", 401));
    } else if (err instanceof jwt.TokenExpiredError) {
      next(new AppError("Your session has expired. Please log in again.", 401));
    } else {
      next(err);
    }
  }
};