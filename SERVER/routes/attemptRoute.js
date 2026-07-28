import express from "express";
import { islogin } from "../middleware/islogin.js";

import {
  startExam,
  saveAnswer,
  getAttempt,
  submitExam,
  nextSection,
  endBreak,
  getResult,
} from "../controller/attemptController.js";

const router = express.Router();

router.post("/start", islogin, startExam);

router.put("/:id/answer", islogin, saveAnswer);

router.get("/:id", islogin, getAttempt);

router.post("/:id/next-section", islogin, nextSection);

router.post("/:id/end-break", islogin, endBreak);

router.post("/:id/submit", islogin, submitExam);

router.get("/:id/result", islogin, getResult);

export default router;
