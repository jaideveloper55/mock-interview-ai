export const feedbackSchema = {
  type: "object",
  properties: {
    overallScore: { type: "number" },
    jobRole: { type: "string" },
    feedback: {
      type: "array",
      items: {
        type: "object",
        properties: {
          question: { type: "string" },
          candidateAnswer: { type: "string" },
          expectedAnswer: { type: "string" },
          feedback: { type: "string" },
          rating: { type: "number" },
        },
        required: [
          "question",
          "candidateAnswer",
          "expectedAnswer",
          "feedback",
          "rating",
        ],
      },
    },
  },
  required: ["overallScore", "jobRole", "feedback"],
};
