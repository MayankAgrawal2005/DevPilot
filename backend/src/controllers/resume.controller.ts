
import { Request, Response } from "express";

import { uploadResumeSchema } from "../validations/resume.validation";

import { uploadResume,getUserResumes,deleteUserResume ,updateUserResume,} from "../services/resume.service";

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

export const getUserResumesController = async (
  req: Request,
  res: Response
) => {
  try {
    // Get logged in user
    const { userId } = req.user as {
      userId: string;
    };

    // Get user's resumes
    const resumes = await getUserResumes(userId);

    return res.status(200).json({
      success: true,
      message: "Resumes fetched successfully.",
      data: resumes,
    });
  } catch (error) {
    const err = error as Error;

    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};




export const deleteResumeController = async (
  req: Request,
  res: Response
) => {
  try {
    // Get logged in user
    const { userId } = req.user as {
      userId: string;
    };

    // Get resume ID from URL
   const resumeId = req.params.resumeId as string;

if (!resumeId) {
  return res.status(400).json({
    success: false,
    message: "Resume ID is required.",
  });
}

    // Delete resume
    await deleteUserResume(userId, resumeId);

    return res.status(200).json({
      success: true,
      message: "Resume deleted successfully.",
    });
  } catch (error) {
    const err = error as Error;

    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};


export const updateResumeController = async (
  req: Request,
  res: Response
) => {
  try {
    // Get logged in user
    const { userId } = req.user as {
      userId: string;
    };

    // Get resume ID from URL
    const resumeId = req.params.resumeId as string;

    if (!resumeId) {
      return res.status(400).json({
        success: false,
        message: "Resume ID is required.",
      });
    }

    // Get title from request body
    const { title } = req.body;

    // Update resume
    const resume = await updateUserResume(
      userId,
      resumeId,
      title,
      req.file
    );

    return res.status(200).json({
      success: true,
      message: "Resume updated successfully.",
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