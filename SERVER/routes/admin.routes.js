import express from "express";
import { getDashboard,bulkUploadQuestions } from "../controller/admin.controller.js";
import { islogin } from "../middleware/islogin.js";
import { isAdmin } from "../middleware/isAdmin.js";
import upload from "../middleware/upload.js";

const router = express.Router();

router.get("/dashboard", islogin, isAdmin, getDashboard);

router.post(
  "/questions/upload",
  islogin,
  isAdmin,
  upload.single("file"),
  bulkUploadQuestions
);
export default router;