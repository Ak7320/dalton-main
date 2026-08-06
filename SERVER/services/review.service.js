import Attempt from "../schema/attemptSchema.js";
import Question from "../schema/questionSchema.js";

export const reviewMistakes = async (userId) => {
  const attempts = await Attempt.find({
    userId,
    status: "completed",
  });

  const wrongAnswers = [];

  attempts.forEach((attempt) => {
    attempt.answers.forEach((answer) => {
      if (!answer.isCorrect) {
        wrongAnswers.push(answer);
      }
    });
  });

  const questionIds = wrongAnswers.map((a) => a.questionId);

  const questions = await Question.find({
    _id: { $in: questionIds },
  });

  const mistakes = wrongAnswers.map((answer) => {
    const question = questions.find(
      (q) => q._id.toString() === answer.questionId.toString()
    );

    if (!question) return null;

    return {
      questionId: question._id,
      question: question.question,
      options: question.options,
      subject: question.subject,
      topic: question.topic,
      difficulty: question.difficulty,
      selectedAnswer: answer.selectedAnswer,
      correctAnswer: question.correctAnswer,
      markedForReview: answer.markedForReview,
      timeTaken: answer.timeTaken,
    };
  });

  return mistakes.filter(Boolean);
};