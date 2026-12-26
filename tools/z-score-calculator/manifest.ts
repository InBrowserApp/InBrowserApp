import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  relatedGroups: ["data-statistics"],
  relatedTools: [
    "standard-deviation-percentile-calculator",
    "probability-distribution-calculator",
    "confidence-interval-calculator",
  ],
  icon: "chart-spline",
  tags: [
    "z score",
    "z-score",
    "standard score",
    "standardization",
    "raw score",
    "z table",
    "normal percentile",
    "inverse normal",
    "standard deviation",
  ],
})
