import { api } from "@/lib/axios.js";

export const practiceService = {
  getQuestionBanks: async () => {
    const response = await api.get("/practice/question-bank");
    if (response.data.success) {
      return response.data.banks;
    }
    throw new Error(response.data.message || "Failed to fetch question banks");
  },

  getRandomPractice: async (data) => {
    const response = await api.post("/practice/random", data);
    if (response.data.success) {
      return response.data.questions;
    }
    throw new Error(response.data.message || "Failed to fetch random practice");
  },

  searchQuestions: async (query) => {
    const response = await api.get(`/practice/search?q=${query}`);
    if (response.data.success) {
      return response.data.questions;
    }
    throw new Error(response.data.message || "Failed to search questions");
  },

  filterQuestions: async (filters) => {
    const params = new URLSearchParams(filters).toString();
    const response = await api.get(`/practice/filter?${params}`);
    if (response.data.success) {
      return response.data.questions;
    }
    throw new Error(response.data.message || "Failed to filter questions");
  },

  getTodayPractice: async () => {
    const response = await api.get("/practice/today");
    if (response.data.success) {
      return response.data.practice;
    }
    throw new Error(response.data.message || "Failed to fetch today's practice");
  },

  getWeakTopics: async () => {
    const response = await api.get("/practice/weak-topics");
    if (response.data.success) {
      return response.data.topics;
    }
    throw new Error(response.data.message || "Failed to fetch weak topics");
  },

  getTimedQuiz: async (data) => {
    const response = await api.post("/practice/timed-quiz", data);
    if (response.data.success) {
      return response.data.quiz;
    }
    throw new Error(response.data.message || "Failed to fetch timed quiz");
  },

  addBookmark: async (questionId) => {
    const response = await api.post(`/practice/bookmark/${questionId}`);
    if (response.data.success) {
      return response.data.bookmarks;
    }
    throw new Error(response.data.message || "Failed to add bookmark");
  },

  removeBookmark: async (questionId) => {
    const response = await api.delete(`/practice/bookmark/${questionId}`);
    if (response.data.success) {
      return response.data.bookmarks;
    }
    throw new Error(response.data.message || "Failed to remove bookmark");
  },

  getBookmarks: async () => {
    const response = await api.get("/practice/bookmarks");
    if (response.data.success) {
      return response.data.bookmarks;
    }
    throw new Error(response.data.message || "Failed to fetch bookmarks");
  },
};
