import axios from "axios";
import { store } from "../store/store";
import { logout } from "../features/auth/authSlice";

const instance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" },
});

// Flag to prevent multiple logout dispatches
let isLoggingOut = false;

// Request interceptor — attach token to every request automatically
instance.interceptors.request.use((config) => {
  const token = store.getState().auth.token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor — handle 401 globally
instance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && !isLoggingOut) {
      isLoggingOut = true;
      
      // Dispatch logout
      store.dispatch(logout());
      
      // Redirect to login (explanation below)
      window.location.href = "/login";
      
      // Reset flag after a delay
      setTimeout(() => {
        isLoggingOut = false;
      }, 1000);
    }
    
    // Extract the API error message
    const message = error.response?.data?.message || error.message || "An unexpected error occurred";
    error.message = message;
    
    return Promise.reject(error);
  }
);

export default instance;