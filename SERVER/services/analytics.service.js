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
    // Overall score already includes manually graded FRQs
    totalScore += attempt.score || 0;

    attempt.answers.forEach((answer) => {
      // =========================
      // MCQ
      // =========================
      if (answer.selectedAnswer !== null) {
        totalQuestions++;

        if (answer.isCorrect) {
          correct++;
        }
      }

      // =========================
      // FRQ
      // =========================
      else if (
        answer.answer &&
        answer.answer.trim().length > 0
      ) {
        // Only include manually graded FRQs
        if (answer.gradingStatus === "graded") {
          totalQuestions++;

          if ((answer.score || 0) > 0) {
            correct++;
          }
        }
      }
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

      // =========================
      // MCQ
      // =========================
      if (question.type === "MCQ") {
        // Don't count unanswered MCQs
        if (answer.selectedAnswer === null) {
          continue;
        }

        topicStats[topic].total++;

        if (answer.isCorrect) {
          topicStats[topic].correct++;
        }
      }

      // =========================
      // FRQ
      // =========================
      else if (question.type === "FRQ") {
        // Unanswered FRQ
        const hasTextAnswer =
          answer.answer &&
          answer.answer.trim().length > 0;

        const hasImageAnswer =
          answer.answerImage &&
          answer.answerImage.trim().length > 0;

        if (!hasTextAnswer && !hasImageAnswer) {
          continue;
        }

        // Don't count pending FRQs as correct or wrong
        if (answer.gradingStatus !== "graded") {
          continue;
        }

        topicStats[topic].total++;

        // Full-credit / partial-credit FRQ
        const frqScore = answer.score || 0;

        if (frqScore > 0) {
          topicStats[topic].correct++;
        }
      }
    }
  }

  const strengths = [];
  const focusAreas = [];

  Object.entries(topicStats).forEach(([topic, value]) => {
    // Ignore topics with no graded/answered questions
    if (value.total === 0) {
      return;
    }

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

  strengths.sort(
    (a, b) => b.accuracy - a.accuracy
  );

  focusAreas.sort(
    (a, b) => a.accuracy - b.accuracy
  );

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

      // =========================
      // Determine whether answer
      // should be included
      // =========================

      let isAnswered = false;
      let isCorrect = false;

      // MCQ
      if (question.type === "MCQ") {
        if (answer.selectedAnswer === null) {
          continue;
        }

        isAnswered = true;
        isCorrect = answer.isCorrect === true;
      }

      // FRQ
      else if (question.type === "FRQ") {
        const hasTextAnswer =
          answer.answer &&
          answer.answer.trim().length > 0;

        const hasImageAnswer =
          answer.answerImage &&
          answer.answerImage.trim().length > 0;

        // No answer
        if (!hasTextAnswer && !hasImageAnswer) {
          continue;
        }

        // Still waiting for manual grading
        if (answer.gradingStatus !== "graded") {
          continue;
        }

        isAnswered = true;

        // For now, any positive FRQ score
        // is treated as correct.
        isCorrect = (answer.score || 0) > 0;
      }

      if (!isAnswered) {
        continue;
      }

      totalQuestions++;

      totalTime += answer.timeTaken || 0;

      if (isCorrect) {
        totalCorrect++;
      }

      // =========================
      // Subject Stats
      // =========================

      if (!subjectStats[question.subject]) {
        subjectStats[question.subject] = {
          attempted: 0,
          correct: 0,
        };
      }

      subjectStats[question.subject].attempted++;

      if (isCorrect) {
        subjectStats[question.subject].correct++;
      }

      // =========================
      // Difficulty Stats
      // =========================

      if (!difficultyStats[question.difficulty]) {
        difficultyStats[question.difficulty] = {
          attempted: 0,
          correct: 0,
        };
      }

      difficultyStats[question.difficulty].attempted++;

      if (isCorrect) {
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

      // =========================
      // Math
      // =========================
      if (question.subject === "Math") {
        mathTotal += question.marks;

        if (question.type === "MCQ") {
          if (answer.isCorrect) {
            mathScore += question.marks;
          }
        } else if (question.type === "FRQ") {
          if (answer.gradingStatus === "graded") {
            mathScore += answer.score || 0;
          }
        }
      }

      // =========================
      // Reading & Writing
      // =========================
      else if (
        question.subject === "Reading & Writing"
      ) {
        readingTotal += question.marks;

        if (question.type === "MCQ") {
          if (answer.isCorrect) {
            readingScore += question.marks;
          }
        } else if (question.type === "FRQ") {
          if (answer.gradingStatus === "graded") {
            readingScore += answer.score || 0;
          }
        }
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
        total: mathTotal + readingTotal > 0 ? mathTotal + readingTotal : attempt.examId.totalQuestions || 100,
      },
      
      percentage: attempt.percentage || 0,
      submittedAt: attempt.submittedAt,
    });
  }

  return performance;
};