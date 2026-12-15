import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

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
  const response = await axios.post(
    `${API_URL}/api/auth/signup`,
    data
  );

  return response.data;
};
export const loginUser = async (data: loginData) => {
  const response = await axios.post("/api/auth/login", data);

  return response.data;
};
export const logoutUser = async () => {
  const response = await axios.post("/auth/logout");

  return response.data;
};