import {
  createInterview,
  findInterviewById,
  findInterviewsByUserId,
  deleteInterviewById,
} from "../models/interview.model";
import { IInterview, GenerateInterviewRequest } from "../types/interview.types";
import mongoose from "mongoose";

export const createNewInterview = async (
  userId: string,
  data: GenerateInterviewRequest,
  aiContent: string
): Promise<IInterview> => {
  return await createInterview({
    userId: new mongoose.Types.ObjectId(userId),
    jobTitle: data.jobTitle,
    description: data.description,
    content: aiContent,
  });
};

export const getInterviewById = async (id: string): Promise<IInterview | null> => {
  return await findInterviewById(id);
};

export const getInterviewsByUserId = async (
  userId: string
): Promise<IInterview[]> => {
  return await findInterviewsByUserId(userId);
};

export const removeInterview = async (id: string): Promise<boolean> => {
  return await deleteInterviewById(id);
};