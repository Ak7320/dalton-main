import Attempt from "../schema/attemptSchema.js";
import Question from "../schema/questionSchema.js";

// =======================
// Start Exam
// =======================
export const startExam = async (req, res) => {
  try {
    const { examId, browser, device, connectionStatus } = req.body;
    const userId = req.user._id;

    // Check if an active attempt already exists
    const existingAttempt = await Attempt.findOne({
      userId,
      examId,
      status: { $ne: "completed" },
    });

    if (existingAttempt) {
      return res.status(200).json({
        success: true,
        message: "Resume existing attempt",
        attempt: existingAttempt,
      });
    }

    const attempt = await Attempt.create({
      userId,
      examId,

      currentSection: 0,
      currentQuestion: 0,

      status: "in_progress",

      lastAutoSave: new Date(),

      environment: {
        browser,
        device,
        connectionStatus,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Exam Started Successfully",
      attempt,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================
// Save Answer
// =======================
export const saveAnswer = async (req, res) => {
  try {
    const { id } = req.params;
    const { questionId, selectedAnswer, markedForReview = false } = req.body;
    const attempt = await Attempt.findOne({
      _id: id,
      userId: req.user._id,
    });

    if (!attempt) {
      return res.status(404).json({
        success: false,
        message: "Attempt not found",
      });
    }

    if (attempt.status === "completed") {
      return res.status(400).json({
        success: false,
        message: "Exam already submitted",
      });
    }

    const question = await Question.findById(questionId);

    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Question not found",
      });
    }

    if (question.examId.toString() !== attempt.examId.toString()) {
      return res.status(400).json({
        success: false,
        message: "Question does not belong to this exam",
      });
    }

    if (selectedAnswer < 0 || selectedAnswer >= question.options.length) {
      return res.status(400).json({
        success: false,
        message: "Invalid selected answer",
      });
    }

    const index = attempt.answers.findIndex(
      (answer) => answer.questionId.toString() === questionId,
    );

    if (index !== -1) {
      if (attempt.answers[index].selectedAnswer !== selectedAnswer) {
        attempt.answersChanged++;
      }

      attempt.answers[index].selectedAnswer = selectedAnswer;
      attempt.answers[index].markedForReview = markedForReview;
    } else {
      attempt.answers.push({
        questionId,
        selectedAnswer,
        markedForReview,
      });
    }

    attempt.lastAutoSave = new Date();

    attempt.markedForReview = attempt.answers.filter(
      (answer) => answer.markedForReview,
    ).length;

    await attempt.save();

    return res.status(200).json({
      success: true,
      message: "Answer saved successfully",
      attempt,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================
// Get Attempt
// =======================
export const getAttempt = async (req, res) => {
  try {
    const { id } = req.params;

    const attempt = await Attempt.findOne({
      _id: id,
      userId: req.user._id,
    })
      .populate("examId")
      .populate("answers.questionId");

    if (!attempt) {
      return res.status(404).json({
        success: false,
        message: "Attempt not found",
      });
    }

    return res.status(200).json({
      success: true,
      attempt,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================
// Submit Exam
// =======================
export const submitExam = async (req, res) => {
  try {
    const { id } = req.params;

    const attempt = await Attempt.findOne({
      _id: id,
      userId: req.user._id,
    });

    if (!attempt) {
      return res.status(404).json({
        success: false,
        message: "Attempt not found",
      });
    }

    if (attempt.status === "completed") {
      return res.status(400).json({
        success: false,
        message: "Exam already submitted",
      });
    }

    // Optional: Uncomment if you don't want empty submissions
    /*
    if (attempt.answers.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No answers submitted",
      });
    }
    */

    let score = 0;
    let markedCount = 0;

    let correct = 0;
    let wrong = 0;
    let skipped = 0;

    const sectionStatsMap = {};

    const questionIds = attempt.answers.map((answer) => answer.questionId);

    const questions = await Question.find({
      _id: { $in: questionIds },
      examId: attempt.examId,
    });

    const questionMap = new Map(
      questions.map((question) => [question._id.toString(), question]),
    );

    for (const answer of attempt.answers) {
      const question = questionMap.get(answer.questionId.toString());

      if (!question) {
        return res.status(400).json({
          success: false,
          message: "Attempt contains invalid question(s)",
        });
      }

      if (answer.markedForReview) {
        markedCount++;
      }

      const sectionId = question.sectionId.toString();

      if (!sectionStatsMap[sectionId]) {
        sectionStatsMap[sectionId] = {
          sectionId: question.sectionId,
          questions: 0,
          correct: 0,
          wrong: 0,
          skipped: 0,
          timeSpent: 0,
          status: "Completed",
        };
      }

      sectionStatsMap[sectionId].questions++;
      sectionStatsMap[sectionId].timeSpent += answer.timeTaken || 0;

      if (answer.selectedAnswer === null) {
        skipped++;
        sectionStatsMap[sectionId].skipped++;
      } else if (question.correctAnswer === answer.selectedAnswer) {
        answer.isCorrect = true;
        score += question.marks;
        correct++;
        sectionStatsMap[sectionId].correct++;
      } else {
        answer.isCorrect = false;
        wrong++;
        sectionStatsMap[sectionId].wrong++;
      }
    }

    attempt.sectionStats = Object.values(sectionStatsMap);
    
    // Explicitly calculate missing skipped questions and ensure score isn't NaN
    attempt.score = score || 0;
    attempt.markedForReview = markedCount || 0;
    attempt.status = "completed";
    attempt.submittedAt = new Date();
    attempt.submissionId = `DP-${Date.now()}`;

    await attempt.save();

    return res.status(200).json({
      success: true,
      message: "Exam Submitted Successfully",
      score,
      attempt,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================
// Get Result
// =======================
export const getResult = async (req, res) => {
  try {
    const { id } = req.params;

    const attempt = await Attempt.findOne({
      _id: id,
      userId: req.user._id,
    })
      .populate("examId")
      .populate("answers.questionId");

    if (!attempt) {
      return res.status(404).json({
        success: false,
        message: "Attempt not found",
      });
    }

    if (attempt.status !== "completed") {
      return res.status(400).json({
        success: false,
        message: "Exam is not submitted yet",
      });
    }

    let correct = 0;
    let wrong = 0;
    let totalMarks = 0;

    for (const answer of attempt.answers) {
      const question = answer.questionId;

      if (!question) continue;

      totalMarks += question.marks;

      if (answer.isCorrect) {
        correct++;
      } else {
        wrong++;
      }
    }
    const totalExamQuestions = attempt.examId.totalQuestions || 98;
    const answeredCount = correct + wrong;
    const skipped = totalExamQuestions - answeredCount;
    
    const accuracy =
      attempt.answers.length > 0
        ? Number(((correct / attempt.answers.length) * 100).toFixed(2))
        : 0;

    const timeTaken =
      attempt.submittedAt && attempt.startedAt
        ? Math.floor(
            (attempt.submittedAt.getTime() - attempt.startedAt.getTime()) /
              1000,
          )
        : 0;

    return res.status(200).json({
      success: true,

      exam: {
        id: attempt.examId._id,
        title: attempt.examId.title,
        category: attempt.examId.category,
        type: attempt.examId.type,
        totalQuestions: attempt.examId.totalQuestions,
      },

      result: {
        score: attempt.score,
        totalMarks,
        correct,
        wrong,
        skipped,
        accuracy,
      },

      attempt: {
        startedAt: attempt.startedAt,
        submittedAt: attempt.submittedAt,
        timeTaken,
        submissionId: attempt.submissionId,
        lastAutoSave: attempt.lastAutoSave,
        markedForReview: attempt.markedForReview,
        answersChanged: attempt.answersChanged,
      },

      environment: attempt.environment,

      sectionStats: attempt.sectionStats,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

import Exam from "../schema/examSchema.js";

export const nextSection = async (req, res) => {
  try {
    const { id } = req.params;

    const attempt = await Attempt.findOne({
      _id: id,
      userId: req.user._id,
    }).populate("examId");

    if (!attempt) {
      return res.status(404).json({
        success: false,
        message: "Attempt not found",
      });
    }

    if (attempt.status === "completed") {
      return res.status(400).json({
        success: false,
        message: "Exam already submitted",
      });
    }

    const sections = attempt.examId.sections;

    if (attempt.currentSection >= sections.length - 1) {
      return res.status(400).json({
        success: false,
        message: "Last section reached. Submit the exam.",
      });
    }

    const current = sections[attempt.currentSection];

    if (current.breakAfter) {
      attempt.status = "break";
      attempt.breakStartedAt = new Date();
    } else {
      attempt.currentSection += 1;
      attempt.currentQuestion = 0;
    }

    await attempt.save();

    return res.status(200).json({
      success: true,
      attempt,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const endBreak = async (req, res) => {
  try {
    const { id } = req.params;

    const attempt = await Attempt.findOne({
      _id: id,
      userId: req.user._id,
    }).populate("examId");

    if (!attempt) {
      return res.status(404).json({
        success: false,
        message: "Attempt not found",
      });
    }

    if (attempt.status !== "break") {
      return res.status(400).json({
        success: false,
        message: "Break not active",
      });
    }
    const currentSection = attempt.examId.sections[attempt.currentSection];

    const breakEndTime =
      new Date(attempt.breakStartedAt).getTime() +
      currentSection.breakDuration * 60 * 1000;

    if (Date.now() < breakEndTime) {
      return res.status(400).json({
        success: false,
        message: "Break time has not finished yet.",
      });
    }

    attempt.currentSection++;
    attempt.currentQuestion = 0;
    attempt.status = "in_progress";
    attempt.breakStartedAt = null;

    await attempt.save();

    return res.status(200).json({
      success: true,
      attempt,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
