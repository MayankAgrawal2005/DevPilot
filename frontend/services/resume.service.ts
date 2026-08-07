import { api } from "@/lib/api";

export interface UploadResumeData {
  title: string;
  file: File;
}

export interface Resume {
  id: string;
  title: string;
  fileName: string;
  resumeUrl: string;
  createdAt: string;
  updatedAt: string;
}

export interface UploadResumeResponse {
  success: boolean;
  message: string;
  data: Resume;
}

export const uploadResume = async (
  data: UploadResumeData
) => {
  const formData = new FormData();

  formData.append("title", data.title);
  formData.append("resume", data.file);

  const token = localStorage.getItem("accessToken");

  return await api<UploadResumeResponse>(
    "/resume/upload",
    {
      method: "POST",
      body: formData,
      token: token ?? undefined,
    }
  );
};