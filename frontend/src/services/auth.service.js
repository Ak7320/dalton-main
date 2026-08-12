import { api } from "@/lib/axios.js";

export const authService = {
  login: async (credentials) => {
    try {
      const response = await api.post("/user/login", credentials);
      if (response.data.newUser || response.data.user) {
        return response.data.newUser || response.data.user;
      }
      throw new Error(response.data.message || "Invalid credentials");
    } catch (error) {
      throw error;
    }
  },
  
  register: async (userData) => {
    try {
      const response = await api.post("/user/signup", userData);
      if (response.data.newUser || response.data.user) {
        return response.data.newUser || response.data.user;
      }
      throw new Error(response.data.message || "Registration failed");
    } catch (error) {
      throw error;
    }
  },

  googleLogin: async (googleTokenData) => {
    try {
      const response = await api.post("/user/auth/google", googleTokenData);
      if (response.data.newUser || response.data.user) {
        return response.data.newUser || response.data.user;
      }
      throw new Error(response.data.message || "Google Login failed");
    } catch (error) {
      throw error;
    }
  },

  getProfile: async () => {
    try {
      const response = await api.get("/user/me");
      if (response.data.user) {
        return response.data.user;
      }
      return null;
    } catch (error) {
      return null;
    }
  },

  logout: async () => {
    try {
      await api.post("/user/logout");
      return true;
    } catch (error) {
      return false;
    }
  }
};
