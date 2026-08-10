import express from "express";

import {
  createQuestion,
  getQuestionsBySection,
  updateQuestion,
  deleteQuestion,
} from "../controller/questionController.js";

import { islogin } from "../middleware/islogin.js";
import { isAdmin } from "../middleware/isAdmin.js";

const router = express.Router();


// Student / exam question access
router.get(
  "/:examId/:sectionId",
  getQuestionsBySection
);


// Admin-only question creation
router.post(
  "/",
  islogin,
  isAdmin,
  createQuestion
);


// Admin-only question update
router.put(
  "/:id",
  islogin,
  isAdmin,
  updateQuestion
);


// Admin-only question deletion
router.delete(
  "/:id",
  islogin,
  isAdmin,
  deleteQuestion
);


export default router;