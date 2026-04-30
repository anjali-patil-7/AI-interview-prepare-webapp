import {
  createNewInterview,
  getInterviewById,
  getInterviewsByUserId,
  removeInterview,
} from "../repositories/interview.repository";
import { generateInterviewQuestions } from "./ai.service";
import { buildPrompt } from "../utils/promptBuilder";
import {
  GenerateInterviewRequest,
  GenerateInterviewResponse,
} from "../types/interview.types";
import { AppError } from "../utils/AppError";

export const generateInterview = async (
  userId: string,
  request: GenerateInterviewRequest
): Promise<GenerateInterviewResponse> => {
  try {
    // Build AI prompt
    const prompt = buildPrompt(request.jobTitle, request.description);

    // Call AI service
    const aiResponse = await generateInterviewQuestions(prompt);

    if (!aiResponse.success) {
      throw new AppError(
        aiResponse.error || "Failed to generate interview",
        500
      );
    }

    // Save to database
    const interview = await createNewInterview(
      userId,
      request,
      aiResponse.content
    );

    // Return formatted response
    return {
      _id: interview._id?.toString() || "",
      jobTitle: interview.jobTitle,
      description: interview.description,
      content: interview.content,
      createdAt: interview.createdAt,
    };
  } catch (error) {
    if (error instanceof AppError) {
      throw error;
    }
    throw new AppError(`Interview generation failed: ${error}`, 500);
  }
};

export const getInterviewHistory = async (
  userId: string
): Promise<GenerateInterviewResponse[]> => {
  try {
    const interviews = await getInterviewsByUserId(userId);

    return interviews.map((interview) => ({
      _id: interview._id?.toString() || "",
      jobTitle: interview.jobTitle,
      description: interview.description,
      content: interview.content,
      createdAt: interview.createdAt,
    }));
  } catch (error) {
    throw new AppError(`Failed to fetch interview history: ${error}`, 500);
  }
};

export const deleteInterview = async (id: string): Promise<boolean> => {
  try {
    return await removeInterview(id);
  } catch (error) {
    throw new AppError(`Failed to delete interview: ${error}`, 500);
  }
};