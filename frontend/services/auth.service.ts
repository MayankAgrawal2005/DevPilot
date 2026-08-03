import { api } from "@/lib/api";

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    accessToken: string;
    refreshToken: string;
    user: User;
  };
}

export interface RegisterResponse {
  success: boolean;
  message: string;
}

export const register = async (data: RegisterData) => {
  return await api<RegisterResponse>("/auth/register", {
    method: "POST",
    body: data,
  });
};

export const login = async (data: LoginData) => {
  return await api<AuthResponse>("/auth/login", {
    method: "POST",
    body: data,
  });
};

export const verifyEmail = async (token: string) => {
  return await api<RegisterResponse>(
    `/auth/verify-email?token=${token}`
  );
};

export const getCurrentUser = async (token: string) => {
  return await api<{
    success: boolean;
    data: User;
  }>("/auth/me", {
    token,
  });
};