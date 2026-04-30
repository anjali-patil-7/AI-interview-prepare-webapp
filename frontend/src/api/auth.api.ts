import axios from "./axios";
import type { RegisterFormData, LoginFormData, AuthResponse } from "../types/auth.types";

interface ApiSuccessResponse<T> {
  success: true;
  message: string;
  data: T;
}

export const registerUser = (data: RegisterFormData) => {
  return axios.post<ApiSuccessResponse<AuthResponse>>("/auth/register", data);
};

export const loginUser = (data: LoginFormData) => {
  return axios.post<ApiSuccessResponse<AuthResponse>>("/auth/login", data);
};