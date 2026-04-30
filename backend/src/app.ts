import express from "express";
import cors from "cors";
import { config } from "./config/env";
import authRoutes from "./routes/auth.routes";
import interviewRoutes from "./routes/interview.routes";
import { errorMiddleware } from "./middlewares/error.middleware";

const app = express();

// CORS — allow frontend origins
const allowedOrigins = config.FRONTEND_URL.split(",").map(url => url.trim());
app.use(
  cors({
    origin: allowedOrigins.length === 1 ? allowedOrigins[0] : allowedOrigins,
    credentials: true,
  })
);

app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/interview", interviewRoutes);

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", env: config.NODE_ENV });
});

// Global error handler (must be last)
app.use(errorMiddleware);

export default app;