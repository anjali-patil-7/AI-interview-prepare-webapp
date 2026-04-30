import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { jwtDecode } from "jwt-decode";
import type { AuthState, SafeUser } from "../../types/auth.types";

const TOKEN_KEY = "ai_interview_token";

// Load persisted token from localStorage on app start
const loadInitialState = (): AuthState => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    try {
      const decoded = jwtDecode<{ exp?: number }>(token);
      const currentTime = Date.now() / 1000;
      if (decoded.exp && decoded.exp < currentTime) {
        // Token is expired
        localStorage.removeItem(TOKEN_KEY);
        return { user: null, token: null, isAuthenticated: false };
      }
      // Token is valid
      return { user: null, token, isAuthenticated: true };
    } catch {
      // Token is malformed
      localStorage.removeItem(TOKEN_KEY);
      return { user: null, token: null, isAuthenticated: false };
    }
  }
  return { user: null, token: null, isAuthenticated: false };
};

const authSlice = createSlice({
  name: "auth",
  initialState: loadInitialState(),
  reducers: {
    // Called after successful login or register
    setCredentials: (
      state,
      action: PayloadAction<{ user: SafeUser; token: string }>
    ) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      localStorage.setItem(TOKEN_KEY, action.payload.token);
    },
    // Called on logout
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      localStorage.removeItem(TOKEN_KEY);
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
