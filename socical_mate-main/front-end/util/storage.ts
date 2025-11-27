// utils/storage.ts
import * as SecureStore from "expo-secure-store";
import Cookies from "js-cookie";
import { Platform } from "react-native";

// 1. Định nghĩa logic cho Web (dùng Cookies)
const cookieStorage = {
  getItemAsync: async (key: string) => {
    if (Platform.OS !== "web") return null;
    return Cookies.get(key) || null;
  },
  setItemAsync: async (key: string, value: string) => {
    if (Platform.OS !== "web") return;
    Cookies.set(key, value, {
      secure: true,
      sameSite: "strict",
    });
  },
  deleteItemAsync: async (key: string) => {
    if (Platform.OS !== "web") return;
    Cookies.remove(key);
  },
};

// 2. Định nghĩa logic cho Native (dùng SecureStore)
// Chúng ta "gói" nó lại để có cùng tên hàm (dù đã trùng rồi)
const nativeStorage = {
  getItemAsync: SecureStore.getItemAsync,
  setItemAsync: SecureStore.setItemAsync,
  deleteItemAsync: SecureStore.deleteItemAsync,
};

// 3. Export module storage_chung dựa trên nền tảng
export const storage = Platform.OS === "web" ? cookieStorage : nativeStorage;
