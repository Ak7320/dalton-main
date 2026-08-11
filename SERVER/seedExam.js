import mongoose from "mongoose";
import Exam from "./schema/examSchema.js";

const updateExam = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/dalton");
    console.log("Connected to DB...");

    const examTitle = "SAT Practice Test 1";

    let exam = await Exam.findOne({ title: examTitle });

    if (exam) {
      console.log(`Updating sections for Exam '${examTitle}' to match your spreadsheet...`);
      exam.sections = [
        {
          name: "Reading & Writing Module 1",
          order: 1,
          duration: 32,
          breakAfter: true,
          breakDuration: 10,
        },
        {
          name: "Reading & Writing Module 2",
          order: 2,
          duration: 32,
          breakAfter: true,
          breakDuration: 10,
        },
        {
          name: "Math Module 1",
          order: 3,
          duration: 35,
          breakAfter: false,
          breakDuration: 0,
        },
        {
          name: "Math Module 2",
          order: 4,
          duration: 35,
          breakAfter: false,
          breakDuration: 0,
        },
      ];
      await exam.save();
      console.log(`Updated Exam '${examTitle}' sections successfully!`);
    } else {
      console.log("Exam not found. Please create it first.");
    }
    
    process.exit(0);
  } catch (error) {
    console.error("Error setting up exam:", error);
    process.exit(1);
  }
};

updateExam();
