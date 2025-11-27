// services/api.js
import { storage } from "@/util/storage";
import axios from "axios";
import { Platform } from "react-native";

let API_BASE_URL =
  Platform.OS === "android"
    ? process.env.EXPO_PUBLIC_ANDROID_URL_BASE
    : process.env.EXPO_PUBLIC_WEB_URL_BASE;

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  withCredentials: true,
});

// === Interceptor cho request ===
api.interceptors.request.use(
  async (config: any) => {
    // Danh sách các đường dẫn không cần token
    const noAuthRoutes = [
      "/auth/login",
      "/auth/register",
      "/auth/verify-register",
      "/auth/refresh-token",
      "/auth/login-with-google",
    ];

    // Nếu URL của request nằm trong danh sách không cần token,
    // thì trả về config ngay lập tức mà không đính kèm token.
    if (
      config.url &&
      noAuthRoutes.some((route) => config.url.endsWith(route))
    ) {
      return config;
    }

    try {
      // Lấy token từ SecureStore
      const token = await storage.getItemAsync("access_token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.log("Lỗi khi lấy token từ SecureStore:", error);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
