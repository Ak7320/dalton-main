import Attempt from "../schema/attemptSchema.js";
import Question from "../schema/questionSchema.js";

export const reviewMistakes = async (userId) => {

  const attempts = await Attempt.find({
    userId,
    status: "completed",
  });

  const mistakes = [];

  for (const attempt of attempts) {

    for (const answer of attempt.answers) {

      if (answer.isCorrect) continue;

      const question = await Question.findById(answer.questionId);

      if (!question) continue;

      mistakes.push({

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

      });

    }

  }

  return mistakes;

};