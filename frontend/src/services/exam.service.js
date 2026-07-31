import { api } from "@/lib/axios.js";

export const examService = {
  // Get all exams
  getAllExams: async () => {
    const response = await api.get("/exams/");
    return response.data;
  },

  // Get a single exam by ID
  getExamById: async (id) => {
    const response = await api.get(`/exams/${id}`);
    return response.data;
  },

  // Create a new exam (Admin function)
  createExam: async (examData) => {
    const response = await api.post("/exams/", examData);
    return response.data;
  },

  // Update an existing exam (Admin function)
  updateExam: async (id, updateData) => {
    const response = await api.put(`/exams/${id}`, updateData);
    return response.data;
  },

  // Delete an exam (Admin function)
  deleteExam: async (id) => {
    const response = await api.delete(`/exams/${id}`);
    return response.data;
  }
};
