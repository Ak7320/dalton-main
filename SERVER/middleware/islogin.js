
import jwt from "jsonwebtoken";
import userModel from "../schema/userSchema.js";

export const islogin = async (req, res, next) => {
  try {
    const token = req.cookies?.token;

    // Check if token exists
    if (!token) {
      return res.status(401).json({
        message: "token not found",
      });
    }

    // Verify JWT token
    const decodedUser = jwt.verify(
      token,
      process.env.JWT_SECRET,
      {
        algorithms: ["HS256"],
      }
    );

    // Validate token payload
    if (!decodedUser?.userId) {
      return res.status(401).json({
        message: "token not valid",
      });
    }

    // Find authenticated user
    const user = await userModel
      .findById(decodedUser.userId)
      .select("-password");

    // Check if user still exists
    if (!user) {
      return res.status(401).json({
        message: "user not found",
      });
    }

    req.user = user;

    next();

  } catch (error) {

    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        message: "Session expired. Please login again",
      });
    }

    if (
      error.name === "JsonWebTokenError" ||
      error.name === "NotBeforeError"
    ) {
      return res.status(401).json({
        message: "token not valid",
      });
    }

    console.error("Authentication error:", error.name);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};
