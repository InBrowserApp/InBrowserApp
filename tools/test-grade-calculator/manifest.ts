import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "book-open",
  tags: [
    "test grade calculator",
    "easy grader",
    "quiz score",
    "grading chart",
    "questions wrong",
    "passing score",
    "exam percentage",
  ],
  relatedGroups: ["numeric-calculations"],
  relatedTools: [
    "final-grade-calculator",
    "weighted-average-calculator",
    "percentage-calculator",
    "math-worksheet-generator",
  ],
})
