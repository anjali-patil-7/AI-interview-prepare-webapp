import { combineReducers } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import interviewReducer from "../features/interview/interviewSlice";

const rootReducer = combineReducers({
  auth: authReducer,
  interview: interviewReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;
