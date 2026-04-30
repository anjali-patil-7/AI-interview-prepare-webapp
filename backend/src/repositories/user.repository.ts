import { userModel, IUser } from "../models/user.model";
import { RegisterDTO } from "../types/user.types";

export const findByEmail = (email: string): Promise<IUser | null> => {
  // Use .select("+password") when you need the password (e.g., login)
  return userModel.findOne({ email }).select("+password");
};

export const findByEmailWithoutPassword = (email: string): Promise<IUser | null> => {
  return userModel.findOne({ email });
};

export const createUser = (data: RegisterDTO): Promise<IUser> => {
  return userModel.create(data);
};

export const findById = (id: string): Promise<IUser | null> => {
  return userModel.findById(id);
};