import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import {
  generateInterview,
  getInterviewHistory,
  deleteInterview,
} from "../services/interview.service";
import { AuthRequest } from "../middlewares/auth.middleware";
import { AppError } from "../utils/AppError";

const generateSchema = z.object({
  jobTitle: z.string().min(2, "Job title is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
});

export const generateInterviewHandler = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = req.userId;
    if (!userId) {
      throw new AppError("Unauthorized", 401);
    }

    const validatedData = generateSchema.parse(req.body);

    const result = await generateInterview(userId, validatedData);

    res.status(201).json({
      success: true,
      data: result,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      next(new AppError(error.errors[0].message, 400));
    } else {
      next(error);
    }
  }
};

export const getInterviewHistoryHandler = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = req.userId;
    if (!userId) {
      throw new AppError("Unauthorized", 401);
    }

    const history = await getInterviewHistory(userId);

    res.status(200).json({
      success: true,
      data: history,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteInterviewHandler = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = req.userId;
    const { id } = req.params;

    if (!userId) {
      throw new AppError("Unauthorized", 401);
    }

    if (!id) {
      throw new AppError("Interview ID is required", 400);
    }

    const success = await deleteInterview(id);

    if (!success) {
      throw new AppError("Interview not found or could not be deleted", 404);
    }

    res.status(200).json({
      success: true,
      message: "Interview deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
