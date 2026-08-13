import { z } from "zod";

export const resumeAnalysisSchema = z.object({
  resumeScore: z.number().min(0).max(100),

  profile: z.string(),

  strengths: z.array(z.string()),

  weaknesses: z.array(z.string()),

  skills: z.array(z.string()),

  skillGaps: z.array(z.string()),

  recommendedSkills: z.array(z.string()),

  careerPaths: z.array(z.string()),

  suggestions: z.array(z.string()),
});

export type ResumeAnalysisInput = z.infer<
  typeof resumeAnalysisSchema
>;