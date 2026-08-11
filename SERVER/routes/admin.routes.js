import express from "express";

import {
  getDashboard,
  bulkUploadQuestions,
  getPendingFRQs,
  gradeFRQ,
  getQuestionBank,
  updateQuestionStatus,
  importQuestionsJSON,
} from "../controller/admin.controller.js";

import { islogin } from "../middleware/islogin.js";
import { isAdmin } from "../middleware/isAdmin.js";
import upload from "../middleware/upload.js";

const router = express.Router();

// =========================
// Dashboard
// =========================

router.get("/dashboard", islogin, isAdmin, getDashboard);

// =========================
// Question Bank
// =========================

// Search + filters + pagination
router.get("/questions", islogin, isAdmin, getQuestionBank);

// Update question status
router.patch("/questions/:id/status", islogin, isAdmin, updateQuestionStatus);

// Bulk Excel / CSV upload
router.post(
  "/questions/upload",
  islogin,
  isAdmin,
  upload.single("file"),
  bulkUploadQuestions,
);

// Import JSON questions
router.post("/questions/import-json", islogin, isAdmin, importQuestionsJSON);

// =========================
// FRQ Management
// =========================

router.get("/frq/pending", islogin, isAdmin, getPendingFRQs);

router.put("/frq/:attemptId/:questionId/grade", islogin, isAdmin, gradeFRQ);

export default router;
