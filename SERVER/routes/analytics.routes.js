import express from "express";
import { islogin } from "../middleware/islogin.js";
import {
  getDashboardAnalytics,
  getScoreTrend,
  getStrengths,
  getDetailedAnalytics,
  getExamHistory,
  getPerformanceByExam,
} from "../controller/analytics.controller.js";

const router = express.Router();

router.get("/dashboard", islogin, getDashboardAnalytics);
router.get("/trend", islogin, getScoreTrend);
router.get("/strengths",islogin,getStrengths);
router.get("/details",islogin,getDetailedAnalytics);
router.get("/history",islogin,getExamHistory);
router.get("/performance-by-exam",islogin,getPerformanceByExam);
export default router;
