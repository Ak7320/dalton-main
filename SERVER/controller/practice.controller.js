import {
  questionBankService,
  randomPracticeService,
  searchQuestionService,
  filterQuestionService,
  todayPracticeService,
  weakTopicsService,
  timedQuizService,
  addBookmarkService,
  removeBookmarkService,
  getBookmarksService,
} from "../services/practice.service.js";

export const getQuestionBanks = async (req, res) => {
  try {
    const banks = await questionBankService();

    return res.status(200).json({
      success: true,
      banks,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const getRandomPractice = async (req, res) => {
  try {
    const questions = await randomPracticeService(req.body);

    return res.status(200).json({
      success: true,
      total: questions.length,
      questions,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const searchQuestions = async (req, res) => {
  try {
    const { q } = req.query;

    const questions = await searchQuestionService(q);

    return res.status(200).json({
      success: true,
      total: questions.length,
      questions,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const filterQuestions = async (req, res) => {
  try {
    const questions = await filterQuestionService(req.query);

    return res.status(200).json({
      success: true,
      total: questions.length,
      questions,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const getTodayPractice = async (req, res) => {
  try {
    

    const data = await todayPracticeService(req.user._id);

    return res.status(200).json({
      success: true,
      practice: data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const getWeakTopics = async (req, res) => {
  try {
    const topics = await weakTopicsService(req.user._id);

    return res.status(200).json({
      success: true,
      total: topics.length,
      topics,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const getTimedQuiz = async (req, res) => {
  try {
    const quiz = await timedQuizService(req.body);

    return res.status(200).json({
      success: true,
      quiz,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const addBookmark = async (req, res) => {
  try {
    const bookmarks = await addBookmarkService(
      req.user._id,
      req.params.questionId
    );

    return res.status(200).json({
      success: true,
      message: "Question bookmarked successfully",
      bookmarks,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const removeBookmark = async (req, res) => {
  try {
    const bookmarks = await removeBookmarkService(
      req.user._id,
      req.params.questionId
    );

    return res.status(200).json({
      success: true,
      message: "Bookmark removed successfully",
      bookmarks,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const getBookmarks = async (req, res) => {
  try {
    const bookmarks = await getBookmarksService(req.user._id);

    return res.status(200).json({
      success: true,
      bookmarks,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};