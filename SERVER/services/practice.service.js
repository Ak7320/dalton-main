import Exam from "../schema/examSchema.js";
import Question from "../schema/questionSchema.js";
import Attempt from "../schema/attemptSchema.js";
import User from "../schema/userSchema.js";

export const questionBankService = async () => {
  const exams = await Exam.find();

  const banks = [];

  for (const exam of exams) {
    const totalQuestions = await Question.countDocuments({
      examId: exam._id,
    });

    let subjects = [];

    if (exam.category === "SAT") {
      subjects = ["Reading", "Writing", "Math"];
    } else if (exam.category === "AP") {
      subjects = ["All Units"];
    } else if (exam.category === "ACT") {
      subjects = ["English", "Math", "Reading", "Science"];
    }

    banks.push({
      examId: exam._id,
      title: exam.title,
      category: exam.category,
      subjects,
      totalQuestions,
    });
  }

  return banks;
};
export const randomPracticeService = async (filters) => {
  const {
    category,
    subject,
    topic,
    difficulty,
    type = "MCQ",
    count = 10,
  } = filters;

  // Find exams of the selected category
  const exams = await Exam.find({ category });

  const examIds = exams.map((exam) => exam._id);

  const query = {
    examId: { $in: examIds },
  };

  if (subject) query.subject = subject;
  if (topic) query.topic = topic;
  if (difficulty) query.difficulty = difficulty;
  if (type) query.type = type;

  const questions = await Question.aggregate([
    {
      $match: query,
    },
    {
      $sample: {
        size: Number(count),
      },
    },
  ]);

  return questions;
};
export const searchQuestionService = async (keyword) => {

  if (!keyword) return [];

  const questions = await Question.find({
    $or: [
      {
        question: {
          $regex: keyword,
          $options: "i",
        },
      },
      {
        topic: {
          $regex: keyword,
          $options: "i",
        },
      },
      {
        subtopic: {
          $regex: keyword,
          $options: "i",
        },
      },
    ],
  });

  return questions;
};
export const filterQuestionService = async (filters) => {
  const {
    category,
    subject,
    topic,
    difficulty,
    type,
  } = filters;

  const query = {};

  if (category) {
    const exams = await Exam.find({ category });

    query.examId = {
      $in: exams.map((exam) => exam._id),
    };
  }

  if (subject) {
    query.subject = subject;
  }

  if (topic) {
    query.topic = topic;
  }

  if (difficulty) {
    query.difficulty = difficulty;
  }

  if (type) {
    query.type = type;
  }

  return await Question.find(query);
};
export const todayPracticeService = async (userId) => {
  const today = new Date();

  today.setHours(0, 0, 0, 0);

  const attempts = await Attempt.find({
    userId,
    updatedAt: { $gte: today },
  });

  let completed = 0;
  let correct = 0;

  attempts.forEach((attempt) => {
    attempt.answers.forEach((answer) => {
      completed++;

      if (answer.isCorrect) {
        correct++;
      }
    });
  });

  const goal = 25;

  return {
    goal,
    completed,
    remaining: Math.max(goal - completed, 0),
    accuracy:
      completed === 0
        ? 0
        : Math.round((correct / completed) * 100),
  };
};


export const weakTopicsService = async (userId) => {
  const attempts = await Attempt.find({ userId }).populate(
    "answers.questionId"
  );

  const topicMap = {};

  attempts.forEach((attempt) => {
    attempt.answers.forEach((answer) => {
      if (!answer.questionId) return;

      const topic = answer.questionId.topic;

      if (!topicMap[topic]) {
        topicMap[topic] = {
          topic,
          attempted: 0,
          correct: 0,
        };
      }

      topicMap[topic].attempted++;

      if (answer.isCorrect) {
        topicMap[topic].correct++;
      }
    });
  });

  const weakTopics = Object.values(topicMap)
    .map((item) => ({
      ...item,
      accuracy: Math.round(
        (item.correct / item.attempted) * 100
      ),
    }))
    .sort((a, b) => a.accuracy - b.accuracy);

  return weakTopics;
};
export const timedQuizService = async (filters) => {
  const {
    category,
    subject,
    topic,
    difficulty,
    type = "MCQ",
    count = 10,
  } = filters;

  const exams = await Exam.find({ category });

  const examIds = exams.map((exam) => exam._id);

  const query = {
    examId: { $in: examIds },
  };

  if (subject) query.subject = subject;
  if (topic) query.topic = topic;
  if (difficulty) query.difficulty = difficulty;
  if (type) query.type = type;

  const questions = await Question.aggregate([
    {
      $match: query,
    },
    {
      $sample: {
        size: Number(count),
      },
    },
  ]);

  return {
    duration: Number(count), // 1 minute per question
    totalQuestions: questions.length,
    questions,
  };
};
export const addBookmarkService = async (userId, questionId) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new Error("User not found");
  }

  if (!user.bookmarks.includes(questionId)) {
    user.bookmarks.push(questionId);
    await user.save();
  }

  return user.bookmarks;
};
export const removeBookmarkService = async (userId, questionId) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new Error("User not found");
  }

  user.bookmarks = user.bookmarks.filter(
    (id) => id.toString() !== questionId
  );

  await user.save();

  return user.bookmarks;
};
export const getBookmarksService = async (userId) => {
  const user = await User.findById(userId).populate("bookmarks");

  if (!user) {
    throw new Error("User not found");
  }

  return user.bookmarks;
};