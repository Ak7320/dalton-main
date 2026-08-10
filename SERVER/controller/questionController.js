import Question from "../schema/questionSchema.js";
import Exam from "../schema/examSchema.js";

// Create Question
export const createQuestion = async (req, res) => {
  try {
    const {
      examId,
      sectionId,
      question,
      category,
      options,
      correctAnswer,
      marks,
      subject,
      module,
      topic,
      subtopic,
      difficulty,
      questionNumber,
      type,
      status,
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
      (section) => section._id.toString() === sectionId
    );

    if (!sectionExists) {
      return res.status(400).json({
        success: false,
        message: "Invalid section for this exam",
      });
    }

    // 3. Validate MCQ correctAnswer
    if (type === "MCQ") {
      if (
        !Array.isArray(options) ||
        correctAnswer < 0 ||
        correctAnswer >= options.length
      ) {
        return res.status(400).json({
          success: false,
          message: "Correct answer index is invalid",
        });
      }
    }

    // 4. Create question
    const newQuestion = await Question.create({
      examId,
      sectionId,
      question,
      category,
      options,
      correctAnswer,
      marks,
      subject,
      module: module || "",
      topic,
      subtopic,
      difficulty,
      questionNumber,
      type,
      status: status || "Published",
    });

    // 5. Update total questions
    const totalQuestions = await Question.countDocuments({
      examId,
    });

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
// Update Question
export const updateQuestion = async (req, res) => {
  try {
    const { id } = req.params;

    const updateData = { ...req.body };

    // Validate correctAnswer if options are being updated
    if (
      updateData.options &&
      updateData.correctAnswer !== undefined
    ) {
      if (
        updateData.correctAnswer < 0 ||
        updateData.correctAnswer >= updateData.options.length
      ) {
        return res.status(400).json({
          success: false,
          message: "Correct answer index is invalid",
        });
      }
    }

    const updatedQuestion = await Question.findByIdAndUpdate(
      id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedQuestion) {
      return res.status(404).json({
        success: false,
        message: "Question not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Question updated successfully",
      question: updatedQuestion,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// Delete Question
export const deleteQuestion = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedQuestion =
      await Question.findByIdAndDelete(id);

    if (!deletedQuestion) {
      return res.status(404).json({
        success: false,
        message: "Question not found",
      });
    }

    // Update exam's total question count
    const totalQuestions = await Question.countDocuments({
      examId: deletedQuestion.examId,
    });

    await Exam.findByIdAndUpdate(
      deletedQuestion.examId,
      {
        totalQuestions,
      }
    );

    return res.status(200).json({
      success: true,
      message: "Question deleted successfully",
      question: deletedQuestion,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
