
import { Request, Response } from "express";

import { uploadResumeSchema } from "../validations/resume.validation";

import { uploadResume } from "../services/resume.service";

export const uploadResumeController = async (
  req: Request,
  res: Response
) => {
  try {
    // Get logged in user
    const { userId } = req.user as {
      userId: string;
    };

    // Validate title
    const validatedData = uploadResumeSchema.parse(req.body);

    // Check file exists
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Resume file is required.",
      });
    }

    // Upload Resume
    const resume = await uploadResume(
      userId,
      validatedData,
      req.file
    );

    return res.status(201).json({
      success: true,
      message: "Resume uploaded successfully.",
      data: resume,
    });
  } catch (error) {
    const err = error as Error;

    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};