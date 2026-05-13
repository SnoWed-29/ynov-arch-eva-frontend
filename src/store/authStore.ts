import { create } from "zustand";
import { authService } from "../services/authService";

interface AuthState {
  token: string | null;
  user: any;
  loading: boolean;
  error: string | null;

  login: (email: string, password: string) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: localStorage.getItem("token"),
  user: JSON.parse(localStorage.getItem("user") || "null"),
  loading: false,
  error: null,

  login: async (email, password) => {
    try {
      set({ loading: true });

      const data = await authService.login(email, password);

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      set({
        token: data.token,
        user: data.user,
        loading: false,
      });
    } catch (err: any) {
      set({
        error: err.response?.data?.message || "Login failed",
        loading: false,
      });
    }
  },

  register: async (formData) => {
    try {
      set({ loading: true });

      const data = await authService.register(formData);

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      set({
        token: data.token,
        user: data.user,
        loading: false,
      });
    } catch (err: any) {
      set({
        error: err.response?.data?.message || "Register failed",
        loading: false,
      });
    }
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    set({
      token: null,
      user: null,
    });
  },
}));