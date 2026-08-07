import { supabase } from "../config/supabase";
import { createResume } from "../repositories/resume.repository";
import { UploadResumeInput } from "../validations/resume.validation";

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