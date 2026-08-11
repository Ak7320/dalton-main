import fs from "fs";
import path from "path";

export const uploadFRQImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No image uploaded",
      });
    }

    const uploadDir = path.join(process.cwd(), "uploads", "frq");

    // Create directory if it doesn't exist
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, {
        recursive: true,
      });
    }

    const extension = path.extname(req.file.originalname);

    const fileName = `${Date.now()}-${Math.round(
      Math.random() * 1e9
    )}${extension}`;

    const filePath = path.join(uploadDir, fileName);

    fs.writeFileSync(filePath, req.file.buffer);

    const imageUrl = `/uploads/frq/${fileName}`;

    return res.status(200).json({
      success: true,
      message: "FRQ image uploaded successfully",
      imageUrl,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};