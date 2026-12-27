import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  relatedGroups: ["data-statistics"],
  relatedTools: [
    "two-sample-t-test-calculator",
    "standard-deviation-percentile-calculator",
    "paired-t-test-calculator",
    "one-way-anova-calculator",
  ],
  icon: "chart-bar",
  tags: [
    "Cohen's d",
    "Hedges' g",
    "effect size",
    "standardized mean difference",
    "pooled standard deviation",
    "independent groups",
  ],
})
