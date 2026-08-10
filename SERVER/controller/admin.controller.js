import {
  dashboardService,
  bulkUploadService,
  getPendingFRQsService,
  gradeFRQService,
  getQuestionBankService,
  updateQuestionStatusService,
  importQuestionsJSONService,
} from "../services/admin.service.js";


// =========================
// Dashboard
// =========================

export const getDashboard = async (req, res) => {
  try {
    const dashboard = await dashboardService();

    return res.status(200).json({
      success: true,
      dashboard,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// =========================
// Bulk Upload Questions
// =========================

export const bulkUploadQuestions = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload an Excel or CSV file.",
      });
    }

    const result = await bulkUploadService(req.file);

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// =========================
// Get Pending FRQs
// =========================

export const getPendingFRQs = async (req, res) => {
  try {
    const pendingFRQs = await getPendingFRQsService();

    return res.status(200).json({
      success: true,
      count: pendingFRQs.length,
      pendingFRQs,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// =========================
// Grade FRQ
// =========================

export const gradeFRQ = async (req, res) => {
  try {
    const { attemptId, questionId } = req.params;

    const { score, feedback } = req.body;

    if (score === undefined || score === null) {
      return res.status(400).json({
        success: false,
        message: "Score is required",
      });
    }

    const result = await gradeFRQService(
      attemptId,
      questionId,
      Number(score),
      feedback
    );

    return res.status(200).json({
      success: true,
      message: "FRQ graded successfully",
      result,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


// =========================
// Question Bank
// Search + Filters + Pagination
// =========================

export const getQuestionBank = async (req, res) => {
  try {
    const {
      search,
      subject,
      difficulty,
      module,
      status,
      category,
      type,
      examId,
      page,
      limit,
    } = req.query;

    const result = await getQuestionBankService({
      search,
      subject,
      difficulty,
      module,
      status,
      category,
      type,
      examId,
      page,
      limit,
    });

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// =========================
// Update Question Status
// =========================

export const updateQuestionStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({
        success: false,
        message: "Status is required",
      });
    }

    const question = await updateQuestionStatusService(
      id,
      status
    );

    return res.status(200).json({
      success: true,
      message: "Question status updated successfully",
      question,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


// =========================
// Import Questions from JSON
// =========================


export const importQuestionsJSON = async (req, res) => {
  try {
    const questions = req.body;

    const result =
      await importQuestionsJSONService(questions);

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};