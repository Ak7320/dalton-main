import mongoose from "mongoose";

const questionSchema = new mongoose.Schema(
  {
    examId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Exam",
      required: true,
    },

    sectionId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },

    passage: {
      type: String,
      default: "",
    },

    question: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      enum: ["SAT", "AP", "ACT"],
      required: true,
    },

    options: {
      type: [String],
      required: true,
      validate: {
        validator: function (arr) {
          // FRQ questions don't need options
          if (this.type === "FRQ") {
            return true;
          }

          // MCQ questions must have at least 2 options
          return arr.length >= 2;
        },
        message: "An MCQ question must have at least 2 options.",
      },
    },

    correctAnswer: {
      type: Number,
      required: true,
    },

    marks: {
      type: Number,
      default: 1,
    },

    subject: {
      type: String,
      enum: ["Math", "Reading & Writing"],
      required: true,
    },

    module: {
      type: String,
      default: "",
      trim:true,
    },

    topic: {
      type: String,
      required: true,
    },

    subtopic: {
      type: String,
      default: "",
    },

    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      default: "Medium",
    },

    questionNumber: {
      type: Number,
      required: true,
    },

    type: {
      type: String,
      enum: ["MCQ", "FRQ"],
      default: "MCQ",
    },

    status: {
      type: String,
      enum: ["Draft", "Published"],
      default: "Published",
    },
  },
  {
    timestamps: true,
  }
);

const Question = mongoose.model("Question", questionSchema);

export default Question;