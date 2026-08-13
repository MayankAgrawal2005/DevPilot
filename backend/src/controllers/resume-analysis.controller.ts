import { Request, Response } from "express";

import {extractResumeText,analyzeResumeById} from "../services/resume-analysis.service";

import {getResumeAnalysisByResumeId,} from "../services/resume-analysis.service";


import { downloadResumeAnalysisPDF } from "../services/resume-analysis.service";
export const extractResumeTextController = async (
  req: Request,
  res: Response
) => {
  try {
    const { userId } = req.user as {
      userId: string;
    };

    const resumeId =
      req.params.resumeId as string;

    if (!resumeId) {
      return res.status(400).json({
        success: false,
        message: "Resume ID is required.",
      });
    }

    const result =
      await extractResumeText(
        userId,
        resumeId
      );

    return res.status(200).json({
      success: true,
      message:
        "Resume text extracted successfully.",
      data: result,
    });
  } catch (error) {
    const err = error as Error;

    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};



export const analyzeResumeController = async (
  req: Request,
  res: Response
) => {
  try {
    const { userId } = req.user as {
      userId: string;
    };

    const resumeId =
      req.params.resumeId as string;

    if (!resumeId) {
      return res.status(400).json({
        success: false,
        message: "Resume ID is required.",
      });
    }

    const analysis =
      await analyzeResumeById(
        userId,
        resumeId
      );

    return res.status(200).json({
      success: true,
      message:
        "Resume analyzed successfully.",
      data: analysis,
    });
  } catch (error) {
    const err = error as Error;

    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};


export const getResumeAnalysisController = async (
  req: Request,
  res: Response
) => {
  try {
    const { userId } = req.user as {
      userId: string;
    };

    const resumeId = req.params.resumeId;

    const analysis =
      await getResumeAnalysisByResumeId(
        userId,
        resumeId! as string
      );

    return res.status(200).json({
      success: true,
      data: analysis,
    });
  } catch (error) {
    const err = error as Error;

    return res.status(404).json({
      success: false,
      message: err.message,
    });
  }
};



export const downloadResumeAnalysisPDFController = async (
  req: Request,
  res: Response
) => {
  try {
    const { userId } = req.user as {
      userId: string;
    };

    const { resumeId } = req.params;

    const { pdfBuffer, title } =
      await downloadResumeAnalysisPDF(
        userId,
        resumeId as string
      );

    res.setHeader(
      "Content-Type",
      "application/pdf"
    );

    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${title}-analysis.pdf"`
    );

    return res.send(pdfBuffer);
  } catch (error) {
    const err = error as Error;

    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};