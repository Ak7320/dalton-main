import fs from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { fileTypeFromBuffer } from "file-type";

export const uploadFRQImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No image uploaded",
      });
    }

    // Detect actual file type
    const fileType = await fileTypeFromBuffer(
      req.file.buffer
    );

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (
      !fileType ||
      !allowedTypes.includes(fileType.mime) ||
      fileType.mime !== req.file.mimetype
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid image format",
      });
    }

    // Create upload directory
    const uploadDir = path.join(
      process.cwd(),
      "uploads",
      "frq"
    );

    await fs.mkdir(uploadDir, {
      recursive: true,
    });

    // Generate safe unique filename
    const fileName = `${randomUUID()}.${fileType.ext}`;

    const filePath = path.join(
      uploadDir,
      fileName
    );

    // Save image asynchronously
    await fs.writeFile(
      filePath,
      req.file.buffer,
      { flag: "wx" }
    );

    const imageUrl = `/uploads/frq/${fileName}`;

    return res.status(200).json({
      success: true,
      message: "FRQ image uploaded successfully",
      imageUrl,
    });

  } catch (error) {
    console.error("FRQ upload error:", error.name);

    return res.status(500).json({
      success: false,
      message: "Image upload failed",
    });
  }
};