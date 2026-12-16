import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  relatedGroups: ["numeric-calculations", "data-statistics"],
  relatedTools: ["final-grade-calculator", "weighted-average-calculator"],
  icon: "book-open",
  tags: [
    "GPA calculator",
    "grade point average",
    "semester GPA",
    "cumulative GPA",
    "course credits",
    "college grades",
    "4.0 scale",
  ],
})
