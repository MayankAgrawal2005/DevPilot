import { api } from "@/lib/api";

export interface ResumeAnalysis {
  id: string;
  resumeId: string;
  resumeScore: number;
  profile: string;
  strengths: string[];
  weaknesses: string[];
  skills: string[];
  skillGaps: string[];
  recommendedSkills: string[];
  careerPaths: string[];
  suggestions: string[];
  createdAt: string;
}

export interface ResumeAnalysisResponse {
  success: boolean;
  data: ResumeAnalysis;
}

export interface AnalyzeResumeResponse {
  success: boolean;
  message: string;
  data: ResumeAnalysis;
}

export const analyzeResume = async (
  resumeId: string
) => {
  const token = localStorage.getItem("accessToken");

  return await api<AnalyzeResumeResponse>(
    `/resume-analysis/${resumeId}/analyze`,
    {
      method: "POST",
      token: token ?? undefined,
    }
  );
};

export const getResumeAnalysis = async (
  resumeId: string
) => {
  const token = localStorage.getItem("accessToken");

  return await api<ResumeAnalysisResponse>(
    `/resume-analysis/${resumeId}`,
    {
      method: "GET",
      token: token ?? undefined,
    }
  );
};


export const downloadResumeReport = async (
  resumeId: string
) => {
  const token = localStorage.getItem("accessToken");

  return await api<Blob>(
    `/resume-analysis/${resumeId}/pdf`,
    {
      method: "GET",
      token: token ?? undefined,
      responseType: "blob",
    }
  );
};