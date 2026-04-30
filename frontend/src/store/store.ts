import { configureStore } from "@reduxjs/toolkit";
import type { RootState } from "./rootReducer";
import rootReducer from "./rootReducer";

export const store = configureStore({
  reducer: rootReducer,
});

export type AppDispatch = typeof store.dispatch;
export type { RootState };
