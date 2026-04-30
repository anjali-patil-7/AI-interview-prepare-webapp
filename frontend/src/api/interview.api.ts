import axios from "./axios";
import type {
  GenerateInterviewFormData,
  Interview,
  InterviewApiResponse,
} from "../types/interview.types";

export const generateInterviewApi = (data: GenerateInterviewFormData) => {
  return axios.post<InterviewApiResponse<Interview>>("/interview/generate", data);
};

export const getInterviewsApi = () => {
  return axios.get<InterviewApiResponse<Interview[]>>("/interview/history");
};

export const deleteInterviewApi = (id: string) => {
  return axios.delete<InterviewApiResponse<null>>(`/interview/${id}`);
};
