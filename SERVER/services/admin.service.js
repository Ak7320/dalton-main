import User from "../schema/userSchema.js";
import Question from "../schema/questionSchema.js";
import Exam from "../schema/examSchema.js";
import Attempt from "../schema/attemptSchema.js";
import xlsx from "xlsx";

export const dashboardService = async () => {
  const [
    totalStudents,
    totalQuestions,
    totalExams,
    totalAttempts,
    completedAttempts,
    inProgressAttempts,
    publishedQuestions,
    draftQuestions,
  ] = await Promise.all([
    User.countDocuments({
      isAdmin: false,
    }),

    Question.countDocuments(),

    Exam.countDocuments(),

    Attempt.countDocuments(),

    Attempt.countDocuments({
      status: "completed",
    }),

    Attempt.countDocuments({
      status: "in_progress",
    }),

    Question.countDocuments({
      status: "Published",
    }),

    Question.countDocuments({
      status: "Draft",
    }),
  ]);

  return {
    totalStudents,
    totalQuestions,
    totalExams,
    totalAttempts,
    completedAttempts,
    inProgressAttempts,
    publishedQuestions,
    draftQuestions,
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
            : row.options || [],

        correctAnswer: row.correctAnswer !== undefined ? Number(row.correctAnswer) : 0,
        marks: Number(row.marks || 1),

        subject: row.subject,
        module: row.module || "",
        topic: row.topic,
        subtopic: row.subtopic || "",

        difficulty: row.difficulty || "Medium",

        questionNumber: Number(row.questionNumber),

        type: row.type || "MCQ",

        status: row.status || "Published",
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
export const getPendingFRQsService = async () => {
  const attempts = await Attempt.find({
    status: "completed",
    "answers.gradingStatus": "pending",
  })
    .populate("userId", "name email")
    .populate("examId", "title");

  const pendingFRQs = [];

  for (const attempt of attempts) {
    for (const answer of attempt.answers) {
      if (answer.gradingStatus !== "pending") {
        continue;
      }

      const question = await Question.findById(answer.questionId);

      if (!question || question.type !== "FRQ") {
        continue;
      }

      pendingFRQs.push({
        attemptId: attempt._id,
        user: attempt.userId,
        exam: attempt.examId,
        question,
        answer: {
          questionId: answer.questionId,
          answer: answer.answer,
          answerImage: answer.answerImage,
          markedForReview: answer.markedForReview,
          timeTaken: answer.timeTaken,
          gradingStatus: answer.gradingStatus,
          score: answer.score,
          feedback: answer.feedback,
        },
        submittedAt: attempt.submittedAt,
      });
    }
  }

  return pendingFRQs;
};
export const gradeFRQService = async (
  attemptId,
  questionId,
  score,
  feedback,
) => {
  const attempt = await Attempt.findById(attemptId);

  if (!attempt) {
    throw new Error("Attempt not found");
  }

  const answer = attempt.answers.find(
    (item) => item.questionId.toString() === questionId.toString(),
  );

  if (!answer) {
    throw new Error("Answer not found in attempt");
  }

  const question = await Question.findById(questionId);

  if (!question) {
    throw new Error("Question not found");
  }

  if (question.type !== "FRQ") {
    throw new Error("This question is not an FRQ");
  }

  if (answer.gradingStatus !== "pending") {
    throw new Error("FRQ has already been graded");
  }

  if (score < 0 || score > question.marks) {
    throw new Error(`Score must be between 0 and ${question.marks}`);
  }

  // Save manual grading
  answer.score = score;
  answer.feedback = feedback || "";
  answer.gradingStatus = "graded";

  // Add FRQ score to overall attempt score
  attempt.score += score;

  await attempt.save();

  return {
    attemptId: attempt._id,
    questionId: answer.questionId,
    score: answer.score,
    feedback: answer.feedback,
    gradingStatus: answer.gradingStatus,
    totalScore: attempt.score,
  };
};
export const getQuestionBankService = async ({
  search = "",
  subject,
  difficulty,
  module,
  status,
  category,
  type,
  examId,
  page = 1,
  limit = 20,
}) => {
  
  const filter = {};

  // Search
  if (search.trim()) {
    filter.question = {
      $regex: search.trim(),
      $options: "i",
    };
  }

  // Filters
  if (subject) {
    filter.subject = subject;
  }

  if (difficulty) {
    filter.difficulty = difficulty;
  }

  if (module) {
    filter.module = module;
  }

  if (status) {
    filter.status = status;
  }

  if (category) {
    filter.category = category;
  }

  if (type) {
    filter.type = type;
  }

  if (examId) {
    filter.examId = examId;
  }

  const pageNumber = Math.max(Number(page) || 1, 1);
  const pageLimit = Math.min(Math.max(Number(limit) || 20, 1), 100);

  const skip = (pageNumber - 1) * pageLimit;

  const [questions, total] = await Promise.all([
    Question.find(filter)
      .populate("examId", "title category type")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(pageLimit),

    Question.countDocuments(filter),
  ]);

  return {
    questions,
    pagination: {
      total,
      page: pageNumber,
      limit: pageLimit,
      totalPages: Math.ceil(total / pageLimit),
    },
  };
};
export const updateQuestionStatusService = async (questionId, status) => {
  if (!["Draft", "Published"].includes(status)) {
    throw new Error("Status must be either Draft or Published");
  }

  const question = await Question.findByIdAndUpdate(
    questionId,
    { status },
    {
      new: true,
      runValidators: true,
    },
  );

  if (!question) {
    throw new Error("Question not found");
  }

  return question;
};
export const importQuestionsJSONService = async (questions) => {
  if (!Array.isArray(questions)) {
    throw new Error("JSON data must contain an array of questions.");
  }

  if (questions.length === 0) {
    throw new Error("JSON file contains no questions.");
  }

  const questionsToInsert = [];
  const failedRows = [];

  for (let i = 0; i < questions.length; i++) {
    const row = questions[i];

    try {
      const exam = await Exam.findOne({
        title: row.examTitle,
      });

      if (!exam) {
        throw new Error(`Exam '${row.examTitle}' not found`);
      }

      const section = exam.sections.find(
        (section) => section.name === row.sectionName,
      );

      if (!section) {
        throw new Error(`Section '${row.sectionName}' not found`);
      }

      let options = row.options || [];

      if (typeof options === "string") {
        options = JSON.parse(options);
      }

      questionsToInsert.push({
        examId: exam._id,
        sectionId: section._id,

        question: row.question,
        category: row.category,

        options,

        correctAnswer:
          row.correctAnswer !== undefined ? Number(row.correctAnswer) : 0,

        marks: Number(row.marks || 1),

        subject: row.subject,
        module: row.module || "",
        topic: row.topic,
        subtopic: row.subtopic || "",

        difficulty: row.difficulty || "Medium",

        questionNumber: Number(row.questionNumber),

        type: row.type || "MCQ",

        status: row.status || "Published",
      });
    } catch (error) {
      failedRows.push({
        row: i + 1,
        error: error.message,
      });
    }
  }

  let inserted = [];

  if (questionsToInsert.length > 0) {
    inserted = await Question.insertMany(questionsToInsert);

    const examIds = [
      ...new Set(
        questionsToInsert.map((question) => question.examId.toString()),
      ),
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
    message: "JSON import completed successfully.",
  };
};
