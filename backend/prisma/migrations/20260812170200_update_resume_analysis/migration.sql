/*
  Warnings:

  - You are about to drop the column `atsScore` on the `ResumeAnalysis` table. All the data in the column will be lost.
  - You are about to drop the column `missingSkills` on the `ResumeAnalysis` table. All the data in the column will be lost.
  - Added the required column `careerPaths` to the `ResumeAnalysis` table without a default value. This is not possible if the table is not empty.
  - Added the required column `recommendedSkills` to the `ResumeAnalysis` table without a default value. This is not possible if the table is not empty.
  - Added the required column `resumeScore` to the `ResumeAnalysis` table without a default value. This is not possible if the table is not empty.
  - Added the required column `skillGaps` to the `ResumeAnalysis` table without a default value. This is not possible if the table is not empty.
  - Added the required column `skills` to the `ResumeAnalysis` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "ResumeAnalysis" DROP COLUMN "atsScore",
DROP COLUMN "missingSkills",
ADD COLUMN     "careerPaths" JSONB NOT NULL,
ADD COLUMN     "profile" TEXT,
ADD COLUMN     "recommendedSkills" JSONB NOT NULL,
ADD COLUMN     "resumeScore" INTEGER NOT NULL,
ADD COLUMN     "skillGaps" JSONB NOT NULL,
ADD COLUMN     "skills" JSONB NOT NULL;
