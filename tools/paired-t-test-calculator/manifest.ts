import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  relatedGroups: ["data-statistics"],
  relatedTools: [
    "two-sample-t-test-calculator",
    "confidence-interval-calculator",
    "standard-deviation-percentile-calculator",
    "correlation-matrix-calculator",
  ],
  icon: "chart-line",
  tags: [
    "paired t-test",
    "paired samples t test",
    "dependent samples",
    "matched pairs",
    "before and after",
    "mean difference",
    "p-value",
    "confidence interval",
  ],
})
