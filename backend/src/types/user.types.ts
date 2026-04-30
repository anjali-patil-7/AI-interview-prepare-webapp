// Data Transfer Objects for auth operations
export interface RegisterDTO {
  name: string;
  email: string;
  password: string;
}

export interface LoginDTO {
  email: string;
  password: string;
}

// Safe user object (without password) returned in responses
export interface SafeUser {
  _id: string;
  name: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthResponse {
  user: SafeUser;
  token: string;
}

// JWT payload
export interface JwtPayload {
  id: string;
}
