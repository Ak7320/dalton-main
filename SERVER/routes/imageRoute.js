import express from "express";

import { uploadFRQImage } from "../controller/imageController.js";
import imageUpload from "../middleware/imageUpload.js";

const router = express.Router();

router.post(
  "/frq",
  imageUpload.single("image"),
  uploadFRQImage
);

export default router;