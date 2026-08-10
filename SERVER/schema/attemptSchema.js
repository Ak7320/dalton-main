import mongoose from "mongoose";

const answerSchema = new mongoose.Schema(
  {
    questionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Question",
      required: true,
    },

    // MCQ answer
    selectedAnswer: {
      type: Number,
      default: null,
    },

    // FRQ text answer
    answer: {
      type: String,
      default: "",
    },

    // FRQ uploaded image URL/path
    answerImage: {
      type: String,
      default: "",
    },

    isCorrect: {
      type: Boolean,
      default: false,
    },

    markedForReview: {
      type: Boolean,
      default: false,
    },

    timeTaken: {
      type: Number,
      default: 0,
    },

    // FRQ manual grading
    gradingStatus: {
      type: String,
      enum: ["pending", "graded"],
      default: "pending",
    },

    score: {
      type: Number,
      default: null,
    },

    feedback: {
      type: String,
      default: "",
    },
  },
  { _id: false },
);

const attemptSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    examId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Exam",
      required: true,
    },

    currentSection: {
      type: Number,
      default: 0,
    },

    currentQuestion: {
      type: Number,
      default: 0,
    },

    status: {
      type: String,
      enum: ["in_progress", "break", "completed"],
      default: "in_progress",
    },

    answers: [answerSchema],

    score: {
      type: Number,
      default: 0,
    },

    startedAt: {
      type: Date,
      default: Date.now,
    },

    breakStartedAt: Date,

    submittedAt: Date,

    // Result Information
    submissionId: {
      type: String,
    },

    lastAutoSave: {
      type: Date,
    },

    // Student Environment
    environment: {
      browser: {
        type: String,
        default: "",
      },
      device: {
        type: String,
        default: "",
      },
      connectionStatus: {
        type: String,
        default: "Unknown",
      },
    },

    // Attempt Analytics
    markedForReview: {
      type: Number,
      default: 0,
    },

    answersChanged: {
      type: Number,
      default: 0,
    },

    // Section-wise Statistics
    sectionStats: [
      {
        sectionId: {
          type: mongoose.Schema.Types.ObjectId,
          required: true,
        },

        questions: {
          type: Number,
          default: 0,
        },

        correct: {
          type: Number,
          default: 0,
        },

        wrong: {
          type: Number,
          default: 0,
        },

        skipped: {
          type: Number,
          default: 0,
        },

        timeSpent: {
          type: Number,
          default: 0,
        },

        status: {
          type: String,
          default: "Completed",
        },
      },
    ],
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("Attempt", attemptSchema);
