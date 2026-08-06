import express from "express";
import { islogin } from "../middleware/islogin.js";
import {
  getQuestionBanks,
  getRandomPractice,
  searchQuestions,
  filterQuestions,
  getTodayPractice,
  getWeakTopics,
  getTimedQuiz,
  addBookmark,
  removeBookmark,
  getBookmarks,
} from "../controller/practice.controller.js";

const router = express.Router();

router.get("/question-bank", islogin, getQuestionBanks);

router.post("/random", islogin, getRandomPractice);

router.get("/search", islogin, searchQuestions);

router.get("/filter", islogin, filterQuestions);

router.get("/today", islogin, getTodayPractice);

router.get("/weak-topics", islogin, getWeakTopics);

router.post("/timed-quiz", islogin, getTimedQuiz);

router.post("/bookmark/:questionId", islogin, addBookmark);

router.delete("/bookmark/:questionId", islogin, removeBookmark);

router.get("/bookmarks", islogin, getBookmarks);

export default router;
