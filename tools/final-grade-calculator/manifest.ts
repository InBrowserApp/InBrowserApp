import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  relatedGroups: ["numeric-calculations", "data-statistics"],
  relatedTools: ["weighted-average-calculator", "percentage-calculator"],
  icon: "book-open",
  tags: [
    "final grade calculator",
    "final exam",
    "required score",
    "course grade",
    "exam weight",
    "target grade",
    "what do I need on my final",
  ],
})
