import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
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

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

app.use("/uploads", express.static("uploads"));

let corsOptions = {
  origin: process.env.FRONTEND,

  credentials: true,
};
app.use(cors(corsOptions));

app.get("/", (req, res) => {
  res.send("Hello World!");
});
app.use("/api/user", userRoute);
app.use("/api/exams", examRoute);
app.use("/api/questions", questionRoute);
app.use("/api/attempt", attemptRoute);
app.use("/api/analytics", analyticsRoute);
app.use("/api/review", reviewRoute);
app.use("/api/practice", practiceRoute);
app.use("/api/admin", adminRoute);
app.use("/api/upload", imageRoute);


app.listen(process.env.PORT || 5000, () => {
  console.log("Server is running on port " + (process.env.PORT || 5000));
});
