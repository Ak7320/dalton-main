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
    enum:["SAT","AP","ACT"],
    required:true
},

    options: {
      type: [String],
      required: true,
      validate: {
        validator: (arr) => arr.length >= 2,
        message: "A question must have at least 2 options.",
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
  },
  {
    timestamps: true,
  },
);

const Question = mongoose.model("Question", questionSchema);

export default Question;
