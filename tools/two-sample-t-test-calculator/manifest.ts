import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  relatedGroups: ["data-statistics"],
  relatedTools: [
    "standard-deviation-percentile-calculator",
    "confidence-interval-calculator",
  ],
  icon: "chart-bar",
  tags: [
    "two-sample t-test",
    "Welch’s t-test",
    "independent samples",
    "p-value",
    "mean difference",
    "confidence interval",
    "statistics",
  ],
})
