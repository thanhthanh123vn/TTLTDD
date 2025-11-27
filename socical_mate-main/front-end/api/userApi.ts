import api from "./axiosConfig";

export const getMe = async () => {
  const response = await api.get("/user/me");

  return response.data;
};
