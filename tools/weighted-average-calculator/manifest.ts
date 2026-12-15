import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  relatedGroups: ["data-statistics"],
  relatedTools: [
    "standard-deviation-percentile-calculator",
    "unit-price-calculator",
    "percentage-change-calculator",
  ],
  icon: "calculator",
  tags: [
    "weighted average",
    "weighted mean",
    "weighted grade",
    "grade calculator",
    "course credits",
    "weighted price",
    "weighted sum",
    "statistics",
  ],
})
