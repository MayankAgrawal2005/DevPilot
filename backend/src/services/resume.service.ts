import { supabase } from "../config/supabase";
import { createResume,findResumesByUserId,findResumeByIdAndUserId,
  deleteResume,updateResume } from "../repositories/resume.repository";

import { UploadResumeInput } from "../validations/resume.validation";
import { deleteResumeAnalysisByResumeId } from "../repositories/resume-analysis.repository";
import { openRouter } from "../config/ai";
export const uploadResume = async (
  userId: string,
  data: UploadResumeInput,
  file: Express.Multer.File
) => {
  const fileExtension =
    file.originalname.split(".").pop();

  const fileName = `${Date.now()}-${userId}.${fileExtension}`;

  const { error } = await supabase.storage
    .from("resumes")
    .upload(fileName, file.buffer, {
      contentType: file.mimetype,
    });

  if (error) {
    throw new Error("Failed to upload resume.");
  }

  const { data: publicUrl } =
    supabase.storage
      .from("resumes")
      .getPublicUrl(fileName);

  const resume = await createResume(
    userId,
    data.title,
    publicUrl.publicUrl,
    file.originalname
  );

  return resume;
};


// export const getUserResumes = async (
//   userId: string
// ) => {
//   return await findResumesByUserId(userId);
// };

export const getUserResumes = async (
  userId: string
) => {
  const resumes = await findResumesByUserId(userId);

  return resumes.map((resume) => ({
    id: resume.id,
    title: resume.title,
    fileName: resume.fileName,
    resumeUrl: resume.resumeUrl,
    createdAt: resume.createdAt,
    isAnalyzed: resume.analyses.length > 0,
  }));
};


export const deleteUserResume = async (
  userId: string,
  resumeId: string
) => {
  // 1. Find resume and verify ownership
  const resume = await findResumeByIdAndUserId(
    resumeId,
    userId
  );

  if (!resume) {
    throw new Error("Resume not found.");
  }

  // 2. Get the Supabase storage file name
  const fileName = resume.resumeUrl.split("/").pop();

  if (!fileName) {
    throw new Error("Resume file path not found.");
  }

  // 3. Delete PDF from Supabase Storage
  const { error } = await supabase.storage
    .from("resumes")
    .remove([fileName]);

  if (error) {
    throw new Error(
      "Failed to delete resume file."
    );
  }

  // 4. Delete resume record from PostgreSQL
  await deleteResume(resumeId, userId);

  return resume;
};


// export const updateUserResume = async (
//   userId: string,
//   resumeId: string,
//   title?: string,
//   file?: Express.Multer.File
// ) => {
//   // 1. Check that the resume belongs to the user
//   const existingResume =
//     await findResumeByIdAndUserId(
//       resumeId,
//       userId
//     );

//   if (!existingResume) {
//     throw new Error("Resume not found.");
//   }

//   let resumeUrl: string | undefined;
//   let fileName: string | undefined;

//   // 2. If a new PDF was provided, upload it
//   if (file) {
//     const fileExtension =
//       file.originalname.split(".").pop();

//     const newFileName = `${Date.now()}-${userId}.${fileExtension}`;

//     const { error } = await supabase.storage
//       .from("resumes")
//       .upload(
//         newFileName,
//         file.buffer,
//         {
//           contentType: file.mimetype,
//         }
//       );

//     if (error) {
//       throw new Error(
//         "Failed to upload new resume."
//       );
//     }

//     const { data: publicUrl } =
//       supabase.storage
//         .from("resumes")
//         .getPublicUrl(newFileName);

//     resumeUrl = publicUrl.publicUrl;
//     fileName = file.originalname;
//   }

//   // 3. Prepare fields to update
//   const updateData: {
//     title?: string;
//     resumeUrl?: string;
//     fileName?: string;
//   } = {};

//   if (title) {
//     updateData.title = title;
//   }

//   if (resumeUrl) {
//     updateData.resumeUrl = resumeUrl;
//   }

//   if (fileName) {
//     updateData.fileName = fileName;
//   }

//   // 4. Update database
//   await updateResume(
//     resumeId,
//     userId,
//     updateData
//   );

//   // 5. Return updated resume
//   return await findResumeByIdAndUserId(
//     resumeId,
//     userId
//   );
// };

export const updateUserResume = async (
  userId: string,
  resumeId: string,
  title?: string,
  file?: Express.Multer.File
) => {
  // 1. Check that the resume belongs to the user
  const existingResume =
    await findResumeByIdAndUserId(
      resumeId,
      userId
    );

  if (!existingResume) {
    throw new Error("Resume not found.");
  }

  let resumeUrl: string | undefined;
  let fileName: string | undefined;

  // 2. If a new PDF was provided, upload it
  if (file) {
    const fileExtension =
      file.originalname.split(".").pop();

    const newFileName = `${Date.now()}-${userId}.${fileExtension}`;

    const { error } = await supabase.storage
      .from("resumes")
      .upload(
        newFileName,
        file.buffer,
        {
          contentType: file.mimetype,
        }
      );

    if (error) {
      throw new Error(
        "Failed to upload new resume."
      );
    }

    const { data: publicUrl } =
      supabase.storage
        .from("resumes")
        .getPublicUrl(newFileName);

    resumeUrl = publicUrl.publicUrl;
    fileName = file.originalname;
  }

  // 3. Prepare fields to update
  const updateData: {
    title?: string;
    resumeUrl?: string;
    fileName?: string;
  } = {};

  if (title) {
    updateData.title = title;
  }

  if (resumeUrl) {
    updateData.resumeUrl = resumeUrl;
  }

  if (fileName) {
    updateData.fileName = fileName;
  }

  // 4. Update database
  await updateResume(
    resumeId,
    userId,
    updateData
  );

  // 5. If PDF changed, remove old analysis
  if (file) {
    await deleteResumeAnalysisByResumeId(
      resumeId
    );
  }

  // 6. Return updated resume
  return await findResumeByIdAndUserId(
    resumeId,
    userId
  );
};