import User from "../schema/userSchema.js";
import Question from "../schema/questionSchema.js";
import Exam from "../schema/examSchema.js";
import Attempt from "../schema/attemptSchema.js";
import xlsx from "xlsx";

export const dashboardService = async () => {
  const totalStudents = await User.countDocuments({
    isAdmin: false,
  });

  const totalQuestions = await Question.countDocuments();

  const totalExams = await Exam.countDocuments();

  const totalAttempts = await Attempt.countDocuments();

  return {
    totalStudents,
    totalQuestions,
    totalExams,
    totalAttempts,
  };
};
export const bulkUploadService = async (file) => {
  const workbook = xlsx.read(file.buffer, {
    type: "buffer",
  });

  const sheet = workbook.Sheets[workbook.SheetNames[0]];

  const rows = xlsx.utils.sheet_to_json(sheet);

  if (rows.length === 0) {
    throw new Error("Excel file is empty.");
  }

  const questionsToInsert = [];
  const failedRows = [];
  
  // Cache to prevent N+1 queries during bulk upload
  const examCache = new Map();
  // Store passage to apply to subsequent questions that leave the column blank
  let currentPassage = "";

  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    
    // Robustly find passage column ignoring case and spaces
    const passageKey = Object.keys(row).find(k => k.trim().toLowerCase() === 'passage');
    if (passageKey && row[passageKey] && String(row[passageKey]).trim() !== "") {
      currentPassage = String(row[passageKey]);
    }

    try {
      let exam = examCache.get(row.examTitle);
      
      if (!exam) {
        exam = await Exam.findOne({
          title: row.examTitle,
        });
        
        if (exam) {
          examCache.set(row.examTitle, exam);
        }
      }

      if (!exam) {
        throw new Error(`Exam '${row.examTitle}' not found`);
      }

      const section = exam.sections.find((s) => s.name === row.sectionName);

      if (!section) {
        throw new Error(`Section '${row.sectionName}' not found`);
      }

      questionsToInsert.push({
        examId: exam._id,
        sectionId: section._id,

        passage: currentPassage,
        question: row.question,
        category: row.category,
        options:
          typeof row.options === "string"
            ? JSON.parse(row.options)
            : row.options,

        correctAnswer: Number(row.correctAnswer),
        marks: Number(row.marks || 1),

        subject: row.subject,
        topic: row.topic,
        subtopic: row.subtopic || "",

        difficulty: row.difficulty || "Medium",

        questionNumber: Number(row.questionNumber),

        type: row.type || "MCQ",
      });
    } catch (error) {
      failedRows.push({
        row: i + 2,
        error: error.message,
      });
    }
  }

  let inserted = [];

  if (questionsToInsert.length > 0) {
    inserted = await Question.insertMany(questionsToInsert);

    // Update totalQuestions for each exam
    const examIds = [
      ...new Set(questionsToInsert.map((q) => q.examId.toString())),
    ];

    for (const examId of examIds) {
      const total = await Question.countDocuments({
        examId,
      });

      await Exam.findByIdAndUpdate(examId, {
        totalQuestions: total,
      });
    }
  }

  return {
    uploaded: inserted.length,
    failed: failedRows.length,
    failedRows,
    message: "Bulk upload completed successfully.",
  };
};
