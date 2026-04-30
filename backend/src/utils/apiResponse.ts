import { ApiSuccess, ApiError } from "../types/api.types";

export const success = <T>(data: T, message = "Success"): ApiSuccess<T> => ({
  success: true,
  message,
  data,
});

export const failure = (message: string): ApiError => ({
  success: false,
  message,
  data: null,
});
