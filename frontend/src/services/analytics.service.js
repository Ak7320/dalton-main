import { api } from "@/lib/axios.js";

export const analyticsService = {
  getDashboardAnalytics: async () => {
    try {
      const response = await api.get("/analytics/dashboard");
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  getScoreTrend: async () => {
    try {
      const response = await api.get("/analytics/trend");
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  getStrengths: async () => {
    try {
      const response = await api.get("/analytics/strengths");
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  getDetailedAnalytics: async () => {
    try {
      const response = await api.get("/analytics/details");
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  getExamHistory: async () => {
    try {
      const response = await api.get("/analytics/history");
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  getPerformanceByExam: async () => {
    try {
      const response = await api.get("/analytics/performance-by-exam");
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }
};
