import { findResumeByIdAndUserId } from "../repositories/resume.repository";
import { extractPdfText } from "../utils/pdf.utils";
import { openRouter } from "../config/ai";
import { createResumeAnalysis, } from "../repositories/resume-analysis.repository";
import { findResumeAnalysisByResumeId } from "../repositories/resume-analysis.repository";
import { resumeAnalysisSchema, } from "../validations/resume-analysis.validation";
import { generateResumeAnalysisPDF } from "./pdf.service";

export const extractResumeText = async (
    userId: string,
    resumeId: string
) => {
    // 1. Check that the resume belongs to the user
    const resume = await findResumeByIdAndUserId(
        resumeId,
        userId
    );

    if (!resume) {
        throw new Error("Resume not found.");
    }

    // 2. Download PDF from Supabase public URL
    const response = await fetch(resume.resumeUrl);

    if (!response.ok) {
        throw new Error(
            "Failed to download resume PDF."
        );
    }

    // 3. Convert response to Buffer
    const arrayBuffer = await response.arrayBuffer();

    const buffer = Buffer.from(arrayBuffer);

    // 4. Extract text
    const text = await extractPdfText(buffer);

    return {
        resumeId: resume.id,
        fileName: resume.fileName,
        text,
    };
};





export const analyzeResume = async (
  resumeText: string
) => {
  const response = await openRouter.chat.send({
    chatRequest: {
      model: "openrouter/free",

      messages: [
        {
          role: "system",
          content: `
You are a professional resume analyzer.

Analyze the provided resume and return a structured
JSON response.

The analysis is based ONLY on the resume.

Do not assume a specific job description.

Return:

{
  "resumeScore": number,
  "profile": string,
  "strengths": string[],
  "weaknesses": string[],
  "skills": string[],
  "skillGaps": string[],
  "recommendedSkills": string[],
  "careerPaths": string[],
  "suggestions": string[]
}

Rules:

- resumeScore must be between 0 and 100.
- Do not randomly recommend unrelated technologies.
- recommendedSkills should logically follow from the
  skills and profile detected in the resume.
- skillGaps should describe potentially useful areas
  to strengthen, not arbitrary missing technologies.
- careerPaths should be based on the demonstrated
  skills and experience.
- suggestions should be practical resume improvements.
- Do not invent experience, skills, education, or projects.
- Return valid JSON only.
          `,
        },
        {
          role: "user",
          content: resumeText,
        },
      ],
    },
  });
  

const content =
  (response as any).choices?.[0]?.message?.content as string;

if (!content) {
  throw new Error("AI did not return any analysis.");
}

// Remove markdown and extra text
const cleanContent = content
  .replace(/```json/gi, "")
  .replace(/```/g, "")
  .trim();

// Extract the JSON object
const jsonStart = cleanContent.indexOf("{");
const jsonEnd = cleanContent.lastIndexOf("}");

if (jsonStart === -1 || jsonEnd === -1) {
  throw new Error("AI returned an invalid JSON response.");
}

const jsonString = cleanContent.slice(
  jsonStart,
  jsonEnd + 1
);

let parsedData: unknown;

try {
  parsedData = JSON.parse(jsonString);
} catch {
  throw new Error("AI returned an invalid JSON response.");
}

const validatedData =
  resumeAnalysisSchema.parse(parsedData);

return validatedData;
};




export const analyzeResumeById = async (
  userId: string,
  resumeId: string
) => {

  const existingAnalysis =
    await findResumeAnalysisByResumeId(resumeId);

  if (existingAnalysis) {
    return existingAnalysis;
  }
  // 1. Extract resume text
  const resumeData =
    await extractResumeText(
      userId,
      resumeId
    );

  // 2. Analyze resume with AI
  const validatedData =
    await analyzeResume(
      resumeData.text
    );

  // 3. Save analysis to database
  const analysis =
    await createResumeAnalysis(
      resumeId,
      validatedData
    );

  // 4. Return saved analysis
  return analysis;
};



export const getResumeAnalysisByResumeId = async (
  userId: string,
  resumeId: string
) => {
  // Verify the resume belongs to the user
  const resume = await findResumeByIdAndUserId(
    resumeId,
    userId
  );

  if (!resume) {
    throw new Error("Resume not found.");
  }

  const analysis =
    await findResumeAnalysisByResumeId(resumeId);

  if (!analysis) {
    throw new Error("Resume has not been analyzed yet.");
  }

  return analysis;
};


export const downloadResumeAnalysisPDF = async (
  userId: string,
  resumeId: string
) => {
  const resume = await findResumeByIdAndUserId(
    resumeId,
    userId
  );

  if (!resume) {
    throw new Error("Resume not found.");
  }

  const analysis =
    await findResumeAnalysisByResumeId(resumeId);

  if (!analysis) {
    throw new Error(
      "Resume has not been analyzed yet."
    );
  }

  const pdfBuffer =
    await generateResumeAnalysisPDF(
      resume.title,
      {
  resumeScore: analysis.resumeScore,
  profile: analysis.profile as string,
  strengths: analysis.strengths as string[],
  weaknesses: analysis.weaknesses as string[],
  skills: analysis.skills as string[],
  skillGaps: analysis.skillGaps as string[],
  recommendedSkills: analysis.recommendedSkills as string[],
  careerPaths: analysis.careerPaths as string[],
  suggestions: analysis.suggestions as string[],
}
    );

  return {
    pdfBuffer,
    title: resume.title,
  };
};