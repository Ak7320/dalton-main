import express from "express";
import { islogin } from "../middleware/islogin.js";
import { getReviewMistakes } from "../controller/review.controller.js";

const router = express.Router();

router.get("/mistakes", islogin, getReviewMistakes);

export default router;