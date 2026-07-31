import Attempt from "../schema/attemptSchema.js";
import Question from "../schema/questionSchema.js";
import Exam from "../schema/examSchema.js";

export const dashboardAnalytics = async (userId) => {

  const attempts = await Attempt.find({
    userId,
    status: "completed",
  });

  const testsTaken = attempts.length;

  let totalQuestions = 0;
  let correct = 0;
  let totalScore = 0;

  attempts.forEach((attempt) => {

    totalScore += attempt.score;

    attempt.answers.forEach(answer => {

      totalQuestions++;

      if (answer.isCorrect)
        correct++;

    });

  });

  const accuracy =
    totalQuestions === 0
      ? 0
      : Math.round((correct / totalQuestions) * 100);

  const averageScore =
    testsTaken === 0
      ? 0
      : Math.round(totalScore / testsTaken);

  return {

    testsTaken,

    questionsSolved: totalQuestions,

    accuracy,

    averageScore,

  };
};
export const scoreTrend = async (userId) => {

  const attempts = await Attempt.find({
    userId,
    status: "completed",
  })
    .populate("examId", "title category")
    .sort({ createdAt: 1 });

  return attempts.map((attempt, index) => ({
    exam: attempt.examId?.title || `Mock ${index + 1}`,
    category: attempt.examId?.category || "Unknown",
    score: attempt.score,
    percentage: attempt.percentage,
    date: attempt.createdAt,
  }));
};
export const strengthsAnalytics = async (userId) => {

  const attempts = await Attempt.find({
    userId,
    status: "completed",
  });

  const topicStats = {};

  for (const attempt of attempts) {

    for (const answer of attempt.answers) {

      const question = await Question.findById(answer.questionId);

      if (!question) continue;

      const topic = question.topic;

      if (!topicStats[topic]) {

        topicStats[topic] = {
          total: 0,
          correct: 0,
        };

      }

      topicStats[topic].total++;

      if (answer.isCorrect) {
        topicStats[topic].correct++;
      }
    }
  }

  const strengths = [];
  const focusAreas = [];

  Object.entries(topicStats).forEach(([topic, value]) => {

    const accuracy = Math.round(
      (value.correct / value.total) * 100
    );

    const item = {
      topic,
      accuracy,
      attempted: value.total,
      correct: value.correct,
    };

    if (accuracy >= 75) {
      strengths.push(item);
    } else {
      focusAreas.push(item);
    }

  });

  strengths.sort((a, b) => b.accuracy - a.accuracy);
  focusAreas.sort((a, b) => a.accuracy - b.accuracy);

  return {
    strengths,
    focusAreas,
  };
};
export const detailedAnalytics = async (userId) => {

  const attempts = await Attempt.find({
    userId,
    status: "completed",
  });

  const subjectStats = {};
  const difficultyStats = {};

  let totalCorrect = 0;
  let totalQuestions = 0;
  let totalTime = 0;

  for (const attempt of attempts) {

    for (const answer of attempt.answers) {

      const question = await Question.findById(answer.questionId);

      if (!question) continue;

      totalQuestions++;

      totalTime += answer.timeTaken || 0;

      if (answer.isCorrect) totalCorrect++;

      // Subject Stats
      if (!subjectStats[question.subject]) {
        subjectStats[question.subject] = {
          attempted: 0,
          correct: 0,
        };
      }

      subjectStats[question.subject].attempted++;

      if (answer.isCorrect) {
        subjectStats[question.subject].correct++;
      }

      // Difficulty Stats
      if (!difficultyStats[question.difficulty]) {
        difficultyStats[question.difficulty] = {
          attempted: 0,
          correct: 0,
        };
      }

      difficultyStats[question.difficulty].attempted++;

      if (answer.isCorrect) {
        difficultyStats[question.difficulty].correct++;
      }

    }

  }

  const averageTime =
    totalQuestions === 0
      ? 0
      : Math.round(totalTime / totalQuestions);

  return {

    totalQuestions,

    totalCorrect,

    totalIncorrect: totalQuestions - totalCorrect,

    averageTime,

    subjectStats,

    difficultyStats,

  };

};

export const examHistory = async (userId) => {

  const attempts = await Attempt.find({
    userId,
    status: "completed",
  }).sort({ submittedAt: -1 });

  const history = [];

  for (const attempt of attempts) {

    const exam = await Exam.findById(attempt.examId);

    if (!exam) continue;

    history.push({

      examId: exam._id,

      title: exam.title,

      category: exam.category,

      totalQuestions: exam.totalQuestions,

      score: attempt.score,

      startedAt: attempt.startedAt,

      submittedAt: attempt.submittedAt,

      duration: attempt.timeSpent,

      status: attempt.status,

    });

  }

  return history;
};
export const performanceByExam = async (userId) => {

  const attempts = await Attempt.find({
    userId,
    status: "completed",
  })
    .populate("examId")
    .populate("answers.questionId");

  const performance = [];

  for (const attempt of attempts) {

    let mathScore = 0;
    let readingScore = 0;

    let mathTotal = 0;
    let readingTotal = 0;

    for (const answer of attempt.answers) {

      const question = answer.questionId;

      if (!question) continue;

      if (question.subject === "Math") {

        mathTotal += question.marks;

        if (answer.isCorrect)
          mathScore += question.marks;

      } else if (question.subject === "Reading & Writing") {

        readingTotal += question.marks;

        if (answer.isCorrect)
          readingScore += question.marks;
      }
    }

    performance.push({

      examId: attempt.examId._id,

      examTitle: attempt.examId.title,

      category: attempt.examId.category,

      type: attempt.examId.type,

      math: {
        score: mathScore,
        total: mathTotal,
      },

      readingWriting: {
        score: readingScore,
        total: readingTotal,
      },

      overall: {
        score: attempt.score,
        total: mathTotal + readingTotal,
      },

      submittedAt: attempt.submittedAt,

    });

  }

  return performance;

};