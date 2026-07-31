import Question from "../schema/questionSchema.js";
import Exam from "../schema/examSchema.js";

// Create Question
export const createQuestion = async (req, res) => {
  try {
    const {
      examId,
      sectionId,
      question,
      options,
      correctAnswer,
      marks,
      subject,
      topic,
      subtopic,
      difficulty,
      questionNumber,
      type,
    } = req.body;

    // 1. Check if exam exists
    const exam = await Exam.findById(examId);

    if (!exam) {
      return res.status(404).json({
        success: false,
        message: "Exam not found",
      });
    }

    // 2. Check if section belongs to exam
    const sectionExists = exam.sections.some(
      (section) => section._id.toString() === sectionId,
    );

    if (!sectionExists) {
      return res.status(400).json({
        success: false,
        message: "Invalid section for this exam",
      });
    }

    // 3. Validate correctAnswer index
    if (correctAnswer < 0 || correctAnswer >= options.length) {
      return res.status(400).json({
        success: false,
        message: "Correct answer index is invalid",
      });
    }

    const newQuestion = await Question.create({
      examId,
      sectionId,
      question,
      options,
      correctAnswer,
      marks,
      subject,
      topic,
      subtopic,
      difficulty,
      questionNumber,
      type,
    });

    // 4. Update total questions
    const totalQuestions = await Question.countDocuments({ examId });
    await Exam.findByIdAndUpdate(examId, {
      totalQuestions,
    });

    return res.status(201).json({
      success: true,
      message: "Question created successfully",
      question: newQuestion,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// Get Questions of a Section
export const getQuestionsBySection = async (req, res) => {
  try {
    const { examId, sectionId } = req.params;

    const questions = await Question.find({
      examId,
      sectionId,
    });

    return res.status(200).json({
      success: true,
      questions,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
