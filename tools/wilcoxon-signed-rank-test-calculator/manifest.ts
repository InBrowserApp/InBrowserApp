import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  relatedGroups: ["data-statistics"],
  relatedTools: [
    "paired-t-test-calculator",
    "mann-whitney-u-test-calculator",
    "standard-deviation-percentile-calculator",
  ],
  icon: "chart-bar",
  tags: [
    "Wilcoxon signed-rank test",
    "paired samples",
    "matched pairs",
    "before and after",
    "nonparametric test",
    "p-value",
    "positive and negative ranks",
  ],
})
