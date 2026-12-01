import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  relatedGroups: ["math-calculators", "data-statistics"],
  relatedTools: ["percentage-change-calculator", "fraction-calculator"],
  icon: "chart-no-axes-column-increasing",
  tags: [
    "standard deviation",
    "percentile",
    "variance",
    "statistics",
    "sample",
    "population",
    "median",
  ],
})
