export const mockQuestions = [
  // Section I, Part A (MCQ) - 28 Questions (Mocking 2 for briefness)
  {
    id: 1,
    type: "mcq",
    section: "Section I",
    part: "Part A",
    text: "For the function f(x) = 3sin(2x) + 5, what is the amplitude?",
    passage: "Function analysis applies to various trigonometric identities.",
    options: ["2", "3", "5", "8"],
    correctAnswer: "3"
  },
  {
    id: 2,
    type: "mcq",
    section: "Section I",
    part: "Part A",
    text: "Which of the following describes the end behavior of the polynomial p(x) = -2x^3 + 4x - 1?",
    options: [
      "As x -> infinity, p(x) -> infinity",
      "As x -> infinity, p(x) -> -infinity",
      "As x -> -infinity, p(x) -> -infinity",
      "None of the above"
    ],
    correctAnswer: "As x -> infinity, p(x) -> -infinity"
  },
  // Section I, Part B (MCQ) - Mocking 2
  {
    id: 3,
    type: "mcq",
    section: "Section I",
    part: "Part B",
    text: "Given the matrix A, determine the determinant (Calculator Active).",
    passage: "Use your graphing calculator to compute the following.",
    options: ["10", "12", "14", "16"],
    correctAnswer: "14"
  },
  {
    id: 4,
    type: "mcq",
    section: "Section I",
    part: "Part B",
    text: "Find the root of the function e^x - x^2 = 0 nearest to x = -1.",
    options: ["-0.703", "-0.500", "-0.812", "-1.100"],
    correctAnswer: "-0.703"
  },
  // Section II, Part A (FRQ) - Mocking 2
  {
    id: 5,
    type: "frq-text",
    section: "Section II",
    part: "Part A",
    text: "A particle moves along the x-axis so that its velocity at time t is given by v(t) = t^2 - 3t + 2.\n\n(a) Find the acceleration of the particle at t = 3.\n(b) Explain the direction of movement.",
    prompt: "Enter your full essay or textual response below. Show all algebraic work if possible."
  },
  {
    id: 6,
    type: "frq-numeric",
    section: "Section II",
    part: "Part A",
    text: "Calculate the definite integral of f(x) from x=0 to x=5 using the data table provided (Data omitted for brevity).",
    prompt: "Enter your numeric calculation."
  },
  // Section II, Part B (FRQ) - Mocking 1
  {
    id: 7,
    type: "frq-text",
    section: "Section II",
    part: "Part B",
    text: "Explain the geometric interpretation of the derivative of the inverse function.",
    prompt: "Provide a detailed textual justification."
  }
];
