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
  },

  // Update a question (Admin boundary)
  updateQuestion: async (id, questionData) => {
    const response = await api.put(`/questions/${id}`, questionData);
    return response.data;
  },

  // Delete a question (Admin boundary)
  deleteQuestion: async (id) => {
    const response = await api.delete(`/questions/${id}`);
    return response.data;
  }
};
