// Standard API response shapes
export interface ApiSuccess<T = unknown> {
  success: true;
  message: string;
  data: T;
}

export interface ApiError {
  success: false;
  message: string;
  data: null;
}

export type ApiResponse<T = unknown> = ApiSuccess<T> | ApiError;
