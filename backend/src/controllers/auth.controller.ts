import { Request, Response, NextFunction } from "express";
import * as authService from "../services/auth.service";
import { success } from "../utils/apiResponse";
import { AppError } from "../utils/AppError";

export const register = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const data = await authService.registerUser(req.body);
    res.status(201).json(success(data, "Account created successfully"));
  } catch (err) {
    next(err);
  }
};

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const data = await authService.loginUser(req.body);
    res.status(200).json(success(data, "Login successful"));
  } catch (err) {
    next(err);
  }
};

export const getMe = async (
  req: Request & { userId?: string },
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.userId) throw new AppError("Not authenticated", 401);
    res.status(200).json(success({ userId: req.userId }, "Authenticated"));
  } catch (err) {
    next(err);
  }
};