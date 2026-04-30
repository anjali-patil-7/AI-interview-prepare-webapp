import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  generateInterviewApi,
  getInterviewsApi,
  deleteInterviewApi,
} from "../../api/interview.api";
import type { Interview, GenerateInterviewFormData } from "../../types/interview.types";

interface InterviewState {
  interviews: Interview[];
  currentInterview: Interview | null;
  loading: boolean;
  error: string | null;
}

const initialState: InterviewState = {
  interviews: [],
  currentInterview: null,
  loading: false,
  error: null,
};

export const generateInterviewThunk = createAsyncThunk(
  "interview/generate",
  async (data: GenerateInterviewFormData, { rejectWithValue }) => {
    try {
      const response = await generateInterviewApi(data);
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to generate interview");
    }
  }
);

export const getInterviewsThunk = createAsyncThunk(
  "interview/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getInterviewsApi();
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to fetch interviews");
    }
  }
);

export const deleteInterviewThunk = createAsyncThunk(
  "interview/delete",
  async (id: string, { rejectWithValue }) => {
    try {
      await deleteInterviewApi(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to delete interview");
    }
  }
);

const interviewSlice = createSlice({
  name: "interview",
  initialState,
  reducers: {
    clearCurrentInterview: (state) => {
      state.currentInterview = null;
    },
    clearInterviewError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Generate Interview
      .addCase(generateInterviewThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(generateInterviewThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.currentInterview = action.payload;
        state.interviews.unshift(action.payload);
      })
      .addCase(generateInterviewThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Get Interviews
      .addCase(getInterviewsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getInterviewsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.interviews = action.payload;
      })
      .addCase(getInterviewsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Delete Interview
      .addCase(deleteInterviewThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteInterviewThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.interviews = state.interviews.filter(
          (interview) => interview._id !== action.payload
        );
        if (state.currentInterview?._id === action.payload) {
          state.currentInterview = null;
        }
      })
      .addCase(deleteInterviewThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearCurrentInterview, clearInterviewError } = interviewSlice.actions;
export default interviewSlice.reducer;
