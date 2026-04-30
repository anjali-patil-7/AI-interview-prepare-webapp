import axios, { AxiosError } from "axios";
import { AIServiceResponse } from "../types/interview.types";

const getApiConfig = () => ({
  apiKey: process.env.OPENROUTER_API_KEY || "",
  apiUrl: process.env.OPENROUTER_URL || "https://openrouter.ai/api/v1",
  model: process.env.AI_MODEL || "openrouter/auto",
});

export const generateInterviewQuestions = async (
  prompt: string
): Promise<AIServiceResponse> => {
  try {
    const config = getApiConfig();

    if (!config.apiKey) {
      throw new Error("OPENROUTER_API_KEY is not configured");
    }

    const response = await axios.post(
      `${config.apiUrl}/chat/completions`,
      {
        model: config.model,
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 2000,
      },
      {
        headers: {
          Authorization: `Bearer ${config.apiKey}`,
          "Content-Type": "application/json",
        },
      }
    );

    const content = response.data.choices?.[0]?.message?.content || "";

    if (!content) {
      return {
        success: false,
        content: "",
        error: "No content returned from AI",
      };
    }

    return {
      success: true,
      content: content.trim(),
    };
  } catch (error) {
    const axiosError = error as AxiosError;
    const errorMessage =
      axiosError.response?.data ||
      axiosError.message ||
      "Failed to generate interview questions";

    console.error("AI Service Error:", errorMessage);

    return {
      success: false,
      content: "",
      error: `AI Service Error: ${JSON.stringify(errorMessage)}`,
    };
  }
};