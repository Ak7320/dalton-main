import { api } from "@/lib/axios.js";

export const questionService = {
  // Get questions for a specific exam and section
  getQuestionsBySection: async (examId, sectionId) => {
    const response = await api.get(`/questions/${examId}/${sectionId}`);
    return response.data;
  },

  // Create a new question (Admin boundary, but good to have)
  createQuestion: async (questionData) => {
    const response = await api.post("/questions/", questionData);
    return response.data;
  }
};
