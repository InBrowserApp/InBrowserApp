import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "chart-no-axes-column-increasing",
  relatedGroups: ["data-statistics"],
  relatedTools: [
    "mann-whitney-u-test-calculator",
    "one-way-anova-calculator",
    "wilcoxon-signed-rank-test-calculator",
  ],
  tags: [
    "Kruskal-Wallis test",
    "Kruskal Wallis H test",
    "rank sum test",
    "nonparametric ANOVA",
    "independent samples",
    "mean rank",
    "tie correction",
    "p-value",
  ],
})
