import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import * as userRepo from "../repositories/user.repository";
import { config } from "../config/env";
import { AppError } from "../utils/AppError";
import {
  RegisterDTO,
  LoginDTO,
  AuthResponse,
  SafeUser,
} from "../types/user.types";

const signToken = (id: string): string => {
  return jwt.sign({ id }, config.JWT_SECRET, {
    expiresIn: config.JWT_EXPIRES_IN,
  } as jwt.SignOptions);
};

const toSafeUser = (user: { toObject: () => Record<string, unknown> }): SafeUser => {
  const { password: _pw, __v, ...safe } = user.toObject();
  return safe as unknown as SafeUser;
};

export const registerUser = async (data: RegisterDTO): Promise<AuthResponse> => {
  // 1. Check if user already exists
  const existing = await userRepo.findByEmailWithoutPassword(data.email);
  if (existing) {
    throw new AppError("An account with this email already exists", 409);
  }

  // 2. Hash the password
  const hashedPassword = await bcrypt.hash(data.password, 10);

  // 3. Create the user
  const newUser = await userRepo.createUser({
    ...data,
    password: hashedPassword,
  });

  // 4. Generate JWT
  const token = signToken(String(newUser._id));

  return { user: toSafeUser(newUser), token };
};

export const loginUser = async (data: LoginDTO): Promise<AuthResponse> => {
  // 1. Find user with password field
  const user = await userRepo.findByEmail(data.email);
  if (!user) {
    throw new AppError("Invalid email or password", 401);
  }

  // 2. Compare passwords
  const isMatch = await bcrypt.compare(data.password, user.password);
  if (!isMatch) {
    throw new AppError("Invalid email or password", 401);
  }

  // 3. Generate JWT
  const token = signToken(String(user._id));

  return { user: toSafeUser(user), token };
};