import mongoose, { Schema } from "mongoose";
import { IInterview } from "../types/interview.types";

const interviewSchema = new Schema<IInterview>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    jobTitle: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    content: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export const interviewModel = mongoose.model<IInterview>("Interview", interviewSchema);

export const createInterview = async (
  interview: Partial<IInterview>
): Promise<IInterview> => {
  try {
    return await interviewModel.create(interview);
  } catch (error) {
    throw new Error(`Failed to create interview: ${error}`);
  }
};

export const findInterviewById = async (
  id: string
): Promise<IInterview | null> => {
  try {
    return await interviewModel.findById(id);
  } catch (error) {
    throw new Error(`Failed to find interview: ${error}`);
  }
};

export const findInterviewsByUserId = async (
  userId: string
): Promise<IInterview[]> => {
  try {
    return await interviewModel.find({ userId }).sort({ createdAt: -1 });
  } catch (error) {
    throw new Error(`Failed to find interviews: ${error}`);
  }
};

export const deleteInterviewById = async (id: string): Promise<boolean> => {
  try {
    const result = await interviewModel.findByIdAndDelete(id);
    return result !== null;
  } catch (error) {
    throw new Error(`Failed to delete interview: ${error}`);
  }
};