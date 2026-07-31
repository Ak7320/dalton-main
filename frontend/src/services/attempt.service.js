import { api } from "@/lib/axios.js";

export const attemptService = {
  // Start a new exam attempt
  startExam: async (examData) => {
    // examData should be an object like: { examId: "123", browser: "Chrome" }
    const response = await api.post("/attempt/start", examData);
    return response.data;
  },

  // Save an answer for a specific question
  saveAnswer: async (attemptId, answerData) => {
    // answerData should be: { questionId: "456", selectedAnswer: 1, markedForReview: false }
    const response = await api.put(`/attempt/${attemptId}/answer`, answerData);
    return response.data;
  },

  // Get the current state of an ongoing attempt
  getAttempt: async (attemptId) => {
    const response = await api.get(`/attempt/${attemptId}`);
    return response.data;
  },

  // Move to the next section of the exam
  nextSection: async (attemptId) => {
    const response = await api.post(`/attempt/${attemptId}/next-section`);
    return response.data;
  },

  // End the 10-minute break early
  endBreak: async (attemptId) => {
    const response = await api.post(`/attempt/${attemptId}/end-break`);
    return response.data;
  },

  // Finalize and lock the exam
  submitExam: async (attemptId) => {
    const response = await api.post(`/attempt/${attemptId}/submit`);
    return response.data;
  },

  // Get the final calculated score
  getResult: async (attemptId) => {
    const response = await api.get(`/attempt/${attemptId}/result`);
    return response.data;
  }
};
