import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  icon: "chart-no-axes-column-increasing",
  relatedGroups: ["data-statistics"],
  relatedTools: [
    "wilcoxon-signed-rank-test-calculator",
    "kruskal-wallis-test-calculator",
    "paired-t-test-calculator",
  ],
  tags: [
    "Friedman test",
    "Friedman ANOVA",
    "repeated measures",
    "matched samples",
    "Kendall's W",
    "mean rank",
    "tie correction",
    "p-value",
  ],
})
