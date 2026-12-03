import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  relatedGroups: ["data-statistics"],
  relatedTools: [
    "probability-distribution-calculator",
    "linear-regression-calculator",
  ],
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
