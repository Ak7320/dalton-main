
import express from "express";

import { uploadFRQImage } from "../controller/imageController.js";
import imageUpload from "../middleware/imageUpload.js";
import { islogin } from "../middleware/islogin.js";

const router = express.Router();

router.post(
  "/frq",
  islogin,
  imageUpload.single("image"),
  uploadFRQImage
);

export default router;
