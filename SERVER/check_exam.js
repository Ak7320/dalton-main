import mongoose from "mongoose";
import Exam from "./schema/examSchema.js";

async function checkExam() {
  await mongoose.connect("mongodb://localhost:27017/dalton");
  const exam = await Exam.findOne({ title: "AP Final Practice" });
  if (exam) {
    const mongoose = (await import("mongoose")).default;
    const Question = (await import("./schema/questionSchema.js")).default;
    const questions = await Question.find({ examId: exam._id });
    console.log(`Exam: ${exam.title} found!`);
    console.log(`Total questions on Exam record: ${exam.totalQuestions}`);
    console.log(`Actual questions loaded in DB: ${questions.length}`);
    const bySection = {};
    questions.forEach(q => {
      bySection[q.sectionId] = (bySection[q.sectionId] || 0) + 1;
    });
    console.log("Questions per section ID:", bySection);
    exam.sections.forEach(s => {
       console.log(`Section: ${s.name} (ID: ${s._id}) has ${bySection[s._id] || 0} questions.`);
    });
  }
  process.exit();
}
checkExam();
