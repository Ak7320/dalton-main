import { api } from "@/lib/axios.js";

export const adminService = {
  getDashboardStats: async () => {
    try {
      const response = await api.get("/admin/dashboard");
      if (response.data.success) {
        return response.data.dashboard;
      }
      throw new Error(response.data.message || "Failed to fetch dashboard stats");
    } catch (error) {
      throw error;
    }
  },

  bulkUploadQuestions: async (file) => {
    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await api.post("/admin/questions/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (response.data.success) {
        return response.data;
      }
      throw new Error(response.data.message || "Failed to upload questions");
    } catch (error) {
      throw error;
    }
  }
};
