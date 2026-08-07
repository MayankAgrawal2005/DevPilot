import { Router } from "express";

import { authenticate } from "../middlewares/auth.middleware";
import { uploadResume } from "../middlewares/upload.middleware";

import { uploadResumeController } from "../controllers/resume.controller";

const router = Router();

router.post(
  "/upload",
  authenticate,
  uploadResume.single("resume"),
  uploadResumeController
);

export default router;