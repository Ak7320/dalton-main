import mongoose from "mongoose";
import Question from "./schema/questionSchema.js";
import Exam from "./schema/examSchema.js";

async function check() {
  await mongoose.connect("mongodb://localhost:27017/dalton");
  // Delete all questions so the user can re-upload cleanly
  await Question.deleteMany({});
  console.log("Cleared all questions for clean slate!");
  
  // reset exam total questions
  await Exam.updateMany({}, { totalQuestions: 0 });
  process.exit(0);
}
check();
