import express from "express";

import {
  createQuestion,
  getQuestionsBySection,
} from "../controller/questionController.js";

const router = express.Router();

router.post("/", createQuestion);
router.get("/:examId/:sectionId", getQuestionsBySection);

export default router;
