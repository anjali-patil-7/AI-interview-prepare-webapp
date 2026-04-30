export interface QAItem {
  question: string;
  answer: string;
}

export interface Interview {
  _id: string;
  jobTitle: string;
  description: string;
  content: string;
  createdAt: string;
}

export interface GenerateInterviewFormData {
  jobTitle: string;
  description: string;
}

export interface InterviewApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
