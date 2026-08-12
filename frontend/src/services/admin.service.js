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

  createExam: async (examData) => {
    try {
      const response = await api.post("/exams", examData);
      if (response.data.success) {
        return response.data;
      }
      throw new Error(response.data.message || "Failed to create exam");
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
  },

  getQuestionBank: async (params) => {
    try {
      const response = await api.get("/admin/questions", { params });
      if (response.data.success) {
        return response.data;
      }
      throw new Error(response.data.message || "Failed to fetch question bank");
    } catch (error) {
      throw error;
    }
  },

  updateQuestionStatus: async (id, status) => {
    try {
      const response = await api.patch(`/admin/questions/${id}/status`, { status });
      if (response.data.success) {
        return response.data;
      }
      throw new Error(response.data.message || "Failed to update status");
    } catch (error) {
      throw error;
    }
  },

  importQuestionsJSON: async (jsonData) => {
    try {
      const response = await api.post("/admin/questions/import-json", jsonData);
      if (response.data.success) {
        return response.data;
      }
      throw new Error(response.data.message || "Failed to import questions");
    } catch (error) {
      throw error;
    }
  },

  getPendingFRQs: async () => {
    try {
      const response = await api.get("/admin/frq/pending");
      if (response.data.success) {
        return response.data;
      }
      throw new Error(response.data.message || "Failed to fetch pending FRQs");
    } catch (error) {
      throw error;
    }
  },

  gradeFRQ: async (attemptId, questionId, gradeData) => {
    try {
      const response = await api.put(`/admin/frq/${attemptId}/${questionId}/grade`, gradeData);
      if (response.data.success) {
        return response.data;
      }
      throw new Error(response.data.message || "Failed to grade FRQ");
    } catch (error) {
      throw error;
    }
  }
};
