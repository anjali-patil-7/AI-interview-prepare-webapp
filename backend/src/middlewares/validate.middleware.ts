import { Request, Response, NextFunction } from "express";
import { ZodSchema, ZodError } from "zod";

export const validate =
  (schema: ZodSchema) =>
  (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const errors = result.error.flatten().fieldErrors;
      // Return the first error message for each field
      const messages = Object.entries(errors)
        .map(([field, msgs]) => `${field}: ${msgs?.[0]}`)
        .join(", ");

      res.status(400).json({
        success: false,
        message: messages || "Validation failed",
        data: null,
      });
      return;
    }

    // Replace body with validated + typed data
    req.body = result.data;
    next();
  };