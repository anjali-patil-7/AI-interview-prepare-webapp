import mongoose, { Document } from "mongoose";

export interface IInterview extends Document {
  _id: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  jobTitle: string;
  description: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface GenerateInterviewRequest {
  jobTitle: string;
  description: string;
}

export interface GenerateInterviewResponse {
  _id: string;
  jobTitle: string;
  description: string;
  content: string;
  createdAt: Date;
}

export interface AIServiceResponse {
  success: boolean;
  content: string;
  error?: string;
}