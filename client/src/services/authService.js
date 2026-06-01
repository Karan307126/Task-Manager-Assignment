import axiosInstance from "../api/axios";

export const authService = {
  async register(name, email, password) {
    const { data } = await axiosInstance.post("/auth/register", {
      name,
      email,
      password,
    });
    return data;
  },

  async login(email, password) {
    const { data } = await axiosInstance.post("/auth/login", {
      email,
      password,
    });
    return data;
  },

  async getMe() {
    const { data } = await axiosInstance.get("/auth/me");
    return data;
  },
};
