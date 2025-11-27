// store/useAuthStore.ts

import { login as apiLogin, loginWithGoogle } from "@/api/authApi";
import { getMe } from "@/api/userApi";
import { storage } from "@/util/storage";
import { create } from "zustand";

interface User {
  id: number;
  username: string;
  email: string;
  avatar: string;
}

interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  checkAuth: () => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  googleLogin: (idToken: string) => Promise<void>;
  logout: () => Promise<void>;
  fetchCurrentUser: () => Promise<void>;
}

// 4. Các hàm bên dưới giờ sẽ dùng 'storage' thay vì 'SecureStore'
export const useAuthStore = create<AuthStore>((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,

  fetchCurrentUser: async () => {
    try {
      const currentUser = await getMe();

      set({
        user: currentUser,
        isAuthenticated: true,
      });
    } catch (error) {
      console.log(error);
      set({
        user: null,
        isAuthenticated: false,
      });
    }
  },
  checkAuth: async () => {
    try {
      const accessToken = await storage.getItemAsync("access_token"); // Dùng storage
      if (accessToken) {
        await get().fetchCurrentUser();
      }
    } catch (error) {
      console.log(error);
    } finally {
      set({
        isLoading: false,
      });
    }
  },
  login: async (email, password) => {
    set({ isLoading: true });
    try {
      const { accessToken, refreshToken } = await apiLogin(email, password);

      await storage.setItemAsync("access_token", accessToken); // Dùng storage
      await storage.setItemAsync("refresh_token", refreshToken); // Dùng storage

      await get().fetchCurrentUser();
    } catch (error) {
      console.log("Lỗi login store:", error);
      set({
        user: null,
        isAuthenticated: false,
      });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },
  googleLogin: async (idToken) => {
    set({ isLoading: true });
    try {
      const { accessToken, refreshToken } = await loginWithGoogle(idToken);

      await storage.setItemAsync("access_token", accessToken); // Dùng storage
      await storage.setItemAsync("refresh_token", refreshToken); // Dùng storage

      await get().fetchCurrentUser();
    } catch (error) {
      console.log(error);
      set({
        user: null,
        isAuthenticated: false,
      });
    } finally {
      set({ isLoading: false });
    }
  },

  logout: async () => {
    await storage.deleteItemAsync("access_token"); // Dùng storage
    await storage.deleteItemAsync("refresh_token"); // Dùng storage

    set({
      user: null,
      isAuthenticated: false,
    });
  },
}));
