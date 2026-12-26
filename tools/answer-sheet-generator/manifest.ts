import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "list-ordered",
  tags: [
    "answer sheet",
    "bubble sheet",
    "multiple choice",
    "printable quiz",
    "exam",
    "MCQ",
    "answer form",
    "PDF",
  ],
  relatedTools: [
    "test-grade-calculator",
    "math-worksheet-generator",
    "printable-flashcard-maker",
    "classroom-seating-chart-maker",
  ],
})
