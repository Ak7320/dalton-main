import { api } from "@/lib/axios.js";

export const reviewService = {
  getReviewMistakes: async () => {
    try {
      const response = await api.get("/review/mistakes");
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }
};
