import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import authRoutes from "./routes/auth.routes";
import resumeRoutes from "./routes/resume.routes";
import resumeAnalysisRoutes from "./routes/resume-analysis.routes";

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(cookieParser());

// Health Check
app.get("/api/v1/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "DevPilot API is running 🚀",
  });
});

// Auth Routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/resume", resumeRoutes);
app.use( "/api/v1/resume-analysis",resumeAnalysisRoutes);
export default app;