import express from "express";
import {
  getAllExams,
  createExam,
  getExamById,
  updateExam,
  deleteExam,
} from "../controller/examController.js";

const router = express.Router();

router.get("/", getAllExams);

router.post("/", createExam);

router.get("/:id", getExamById);

router.put("/:id", updateExam);

router.delete("/:id", deleteExam);

export default router;
