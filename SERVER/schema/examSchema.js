import mongoose from "mongoose";

const sectionSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    order: {
      type: Number,
      required: true,
    },

    duration: {
      type: Number,
      required: true,
    },

    breakAfter: {
      type: Boolean,
      default: false,
    },

    breakDuration: {
      type: Number,
      default: 0,
    },
  },
  { _id: true },
);

const examSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      enum: ["SAT", "AP", "ACT"],
      required: true,
    },

    type: {
      type: String,
      enum: ["FULL_LENGTH", "STANDARD", "ADAPTIVE"],
      required: true,
    },

    totalDuration: {
      type: Number,
      default: 0,
    },

    totalQuestions: {
      type: Number,
      default: 0,
    },

    sections: [sectionSchema],
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("Exam", examSchema);
