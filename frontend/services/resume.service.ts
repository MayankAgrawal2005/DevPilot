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

  isAnalyzed: boolean;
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

export const getUserResumes = async () => {
  const token = localStorage.getItem("accessToken");

  return await api<{
    success: boolean;
    message: string;
    data: Resume[];
  }>("/resume", {
    method: "GET",
    token: token ?? undefined,
  });
};


export const deleteResume = async (
  resumeId: string
) => {
  const token = localStorage.getItem("accessToken");

  return await api<{
    success: boolean;
    message: string;
  }>(`/resume/${resumeId}`, {
    method: "DELETE",
    token: token ?? undefined,
  });
};

export const updateResume = async (
  resumeId: string,
  title?: string,
  file?: File
) => {
  const formData = new FormData();

  if (title) {
    formData.append("title", title);
  }

  if (file) {
    formData.append("resume", file);
  }

  const token = localStorage.getItem("accessToken");

  return await api<{
    success: boolean;
    message: string;
    data: Resume;
  }>(`/resume/${resumeId}`, {
    method: "PUT",
    body: formData,
    token: token ?? undefined,
  });
};