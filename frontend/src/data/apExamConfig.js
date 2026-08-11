export const apExamConfig = {
  subject: "AP Precalculus",
  sections: [
    {
      name: "Section I",
      type: "MCQ",
      parts: [
        {
          name: "Part A",
          questions: 28,
          duration: 80,
          calculator: false
        },
        {
          name: "Part B",
          questions: 12,
          duration: 40,
          calculator: "desmos"
        }
      ]
    },
    {
       name: "BREAK",
       type: "BREAK",
       duration: 10
    },
    {
      name: "Section II",
      type: "FRQ",
      parts: [
        {
          name: "Part A",
          questions: 2,
          duration: 30,
          calculator: "desmos"
        },
        {
          name: "Part B",
          questions: 2,
          duration: 30,
          calculator: false
        }
      ]
    }
  ]
};
