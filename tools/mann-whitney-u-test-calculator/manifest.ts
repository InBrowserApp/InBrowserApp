import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  relatedGroups: ["data-statistics"],
  relatedTools: [
    "two-sample-t-test-calculator",
    "paired-t-test-calculator",
    "standard-deviation-percentile-calculator",
  ],
  icon: "chart-bar",
  tags: [
    "Mann-Whitney U test",
    "Wilcoxon rank-sum test",
    "independent samples",
    "nonparametric test",
    "p-value",
    "rank-biserial correlation",
    "statistics",
  ],
})
