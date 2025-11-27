import api from "./axiosConfig";

export const login = async (email: string, password: string) => {
  const response = await api.post("/auth/login", { email, password });

  return response.data;
};

export const loginWithGoogle = async (idToken: string) => {
  const response = await api.post("/auth/login-with-google", {
    idToken: idToken,
  });

  return response.data;
};

export const register = async (
  username: string,
  password: string,
  email: string
) => {
  const response = await api.post("/auth/register", {
    username,
    password,
    email,
  });
  return response.data;
};

export const verifyOtp = async (otp: string) => {
  const response = await api.post("/auth/verify-register", { otp });
  return response.data;
};
