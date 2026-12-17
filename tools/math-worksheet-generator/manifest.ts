import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  secondaryCategories: ["pdf"],
  icon: "calculator",
  relatedTools: [
    "multiplication-chart",
    "flashcard-maker",
    "graph-paper-generator",
  ],
  tags: [
    "math worksheet generator",
    "printable math worksheets",
    "arithmetic practice",
    "addition",
    "subtraction",
    "multiplication",
    "division",
    "mixed operations",
    "answer key",
    "PDF",
  ],
})
