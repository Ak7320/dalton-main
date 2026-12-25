import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import helmet from "helmet";

dotenv.config();

import connection from "./database/db.js";
import userRoute from "./routes/userRotue.js";
import examRoute from "./routes/examRoute.js";
import questionRoute from "./routes/questionRoute.js";
import attemptRoute from "./routes/attemptRoute.js";
import analyticsRoute from "./routes/analytics.routes.js";
import reviewRoute from "./routes/review.routes.js";
import practiceRoute from "./routes/practice.routes.js";
import adminRoute from "./routes/admin.routes.js";
import imageRoute from "./routes/imageRoute.js";

const app = express();

const PORT = process.env.PORT || 5000;

// Trust Render's reverse proxy
app.set("trust proxy", 1);

// Security headers
app.use(
  helmet({
    crossOriginResourcePolicy: {
      policy: "cross-origin",
    },
  })
);

// Disable Express identification header
app.disable("x-powered-by");

// Allowed frontend origins
const allowedOrigins = (process.env.FRONTEND || "")
  .split(",")
  .map(origin => origin.trim())
  .filter(Boolean);

// CORS configuration
const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      const error = new Error("Not allowed by CORS");
      error.status = 403;
      callback(error);
    }
  },
  credentials: true,
};

app.use(cors(corsOptions));

// CSRF origin protection
app.use("/api", (req, res, next) => {
  const safeMethods = ["GET", "HEAD", "OPTIONS"];

  if (safeMethods.includes(req.method)) {
    return next();
  }

  const origin = req.get("Origin");

  if (origin && allowedOrigins.includes(origin)) {
    return next();
  }

  return res.status(403).json({
    success: false,
    message: "Request origin not allowed",
  });
});

// Middlewares
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());

app.use(
  express.urlencoded({
    extended: true,
    limit: "1mb",
  })
);

// Static uploads
app.use("/uploads", express.static("uploads"));

// Health check
app.get("/", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "ThePrepCentral API is running",
  });
});

// API Routes
app.use("/api/user", userRoute);
app.use("/api/exams", examRoute);
app.use("/api/questions", questionRoute);
app.use("/api/attempt", attemptRoute);
app.use("/api/analytics", analyticsRoute);
app.use("/api/review", reviewRoute);
app.use("/api/practice", practiceRoute);
app.use("/api/admin", adminRoute);
app.use("/api/upload", imageRoute);

// Global error handling middleware
app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  if (err.message === "Not allowed by CORS") {
    return res.status(403).json({
      success: false,
      message: "Request origin not allowed",
    });
  }

  console.error("Server error:", err.name);

  return res.status(500).json({
    success: false,
    message: "Internal server error",
  });
});

// Start server after database connection
connection.then(() => {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running on port ${PORT}`);
  });
});