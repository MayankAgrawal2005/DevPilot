import prisma from "../lib/prisma";

export const createResumeAnalysis = async (
  resumeId: string,
  data: {
    resumeScore: number;
    profile: string;
    strengths: string[];
    weaknesses: string[];
    skills: string[];
    skillGaps: string[];
    recommendedSkills: string[];
    careerPaths: string[];
    suggestions: string[];
  }
) => {
  return await prisma.resumeAnalysis.create({
    data: {
      resumeId,
      resumeScore: data.resumeScore,
      profile: data.profile,
      strengths: data.strengths,
      weaknesses: data.weaknesses,
      skills: data.skills,
      skillGaps: data.skillGaps,
      recommendedSkills: data.recommendedSkills,
      careerPaths: data.careerPaths,
      suggestions: data.suggestions,
    } as any,
  });
};


export const findResumeAnalysisByResumeId = async (
  resumeId: string
) => {
  return await prisma.resumeAnalysis.findFirst({
    where: {
      resumeId,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

export const deleteResumeAnalysisByResumeId = async (
  resumeId: string
) => {
  return await prisma.resumeAnalysis.deleteMany({
    where: {
      resumeId,
    },
  });
};

