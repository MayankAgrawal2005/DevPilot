import prisma from "../lib/prisma";

export const createResume = async (
  userId: string,
  title: string,
  resumeUrl: string,
  fileName: string
) => {
  return await prisma.resume.create({
    data: {
      userId,
      title,
      resumeUrl,
      fileName,
    },
  });
};

export const findResumeById = async (resumeId: string) => {
  return await prisma.resume.findUnique({
    where: {
      id: resumeId,
    },
    include: {
      analyses: true,
      matches: true,
    },
  });
};

// export const findResumesByUserId = async (
//   userId: string
// ) => {
//   return await prisma.resume.findMany({
//     where: {
//       userId,
//     },
//     orderBy: {
//       createdAt: "desc",
//     },
//   });
// };

export const findResumesByUserId = async (
  userId: string
) => {
  return await prisma.resume.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },

    include: {
      analyses: {
        select: {
          id: true,
        },
        take: 1,
      },
    },
  });
};

export const findResumeByIdAndUserId = async (
  resumeId: string,
  userId: string
) => {
  return await prisma.resume.findFirst({
    where: {
      id: resumeId,
      userId,
    },
  });
};

export const deleteResume = async (
  resumeId: string,
  userId: string
) => {
  return await prisma.resume.deleteMany({
    where: {
      id: resumeId,
      userId,
    },
  });
};


export const updateResume = async (
  resumeId: string,
  userId: string,
  data: {
    title?: string;
    resumeUrl?: string;
    fileName?: string;
  }
) => {
  return await prisma.resume.updateMany({
    where: {
      id: resumeId,
      userId,
    },
    data,
  });
};