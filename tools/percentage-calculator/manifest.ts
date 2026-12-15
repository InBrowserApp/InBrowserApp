import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  secondaryCategories: ["finance"],
  relatedGroups: ["numeric-calculations"],
  relatedTools: [
    "percentage-change-calculator",
    "discount-calculator",
    "fraction-calculator",
  ],
  icon: "percent",
  tags: [
    "percentage",
    "percent calculator",
    "percent of",
    "what percentage",
    "part of a whole",
    "reverse percentage",
  ],
})
