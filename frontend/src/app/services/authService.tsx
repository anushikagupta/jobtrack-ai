import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const authApi = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

export interface SignupData {
  name: string;
  email: string;
  password: string;
}
export interface loginData {
  email: string;
  password: string;
}
export const signupUser = async (data: SignupData) => {
  const response = await authApi.post("/api/auth/signup", data);

  return response.data;
};
export const loginUser = async (data: loginData) => {
  const response = await authApi.post("/api/auth/login", data);

  return response.data;
};
export const getCurrentUser = async () => {
  const { data } = await authApi.get("/api/auth/me");
  return data;
};

export const logoutUser = async () => {
  const { data } = await authApi.post("/api/auth/logout");
  return data;
};