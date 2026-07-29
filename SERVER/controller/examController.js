import Exam from "../schema/examSchema.js";

// Get all exams
export const getAllExams = async (req, res) => {
  try {
    const exams = await Exam.find();

    return res.status(200).json({
      success: true,
      exams,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Create Exam
export const createExam = async (req, res) => {
  try {
    const { title, category, type, sections } = req.body;

    // Calculate total duration automatically
    const totalDuration = sections.reduce((sum, section) => {
      return (
        sum +
        section.duration +
        (section.breakAfter ? section.breakDuration : 0)
      );
    }, 0);

    const exam = await Exam.create({
      title,
      category,
      type,
      sections,
      totalDuration,
      totalQuestions: 0,
    });

    return res.status(201).json({
      success: true,
      message: "Exam Created Successfully",
      exam,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const getExamById = async (req, res) => {
  try {
    const exam = await Exam.findById(req.params.id);

    if (!exam) {
      return res.status(404).json({
        success: false,
        message: "Exam not found",
      });
    }

    return res.status(200).json({
      success: true,
      exam,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const updateExam = async (req, res) => {
  try {
    const updateData = { ...req.body };

    if (updateData.sections) {
      updateData.totalDuration = updateData.sections.reduce(
        (sum, section) =>
          sum +
          section.duration +
          (section.breakAfter ? section.breakDuration : 0),
        0,
      );
    }

    const updatedExam = await Exam.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true,
      },
    );

    if (!updatedExam) {
      return res.status(404).json({
        success: false,
        message: "Exam not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Exam updated successfully",
      exam: updatedExam,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const deleteExam = async (req, res) => {
  try {
    const deletedExam = await Exam.findByIdAndDelete(req.params.id);

    if (!deletedExam) {
      return res.status(404).json({
        success: false,
        message: "Exam not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Exam deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
