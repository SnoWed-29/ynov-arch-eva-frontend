import API from "../config/api";

export const authService = {
  login: async (email: string, password: string) => {
    const response = await API.post("/auth/login", {
      email,
      password,
    });

    return response.data;
  },

  register: async (data: any) => {
    const response = await API.post("/auth/register", data);

    return response.data;
  },

  getProfile: async () => {
    const response = await API.get("/auth/me");

    return response.data;
  },

  updateProfile: async (data: any) => {
    const response = await API.patch("/auth/profile", data);

    return response.data;
  },
};