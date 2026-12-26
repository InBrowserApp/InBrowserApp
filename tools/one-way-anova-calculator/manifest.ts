import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "chart-no-axes-column-increasing",
  relatedGroups: ["data-statistics"],
  relatedTools: [
    "two-sample-t-test-calculator",
    "paired-t-test-calculator",
    "standard-deviation-percentile-calculator",
  ],
  tags: [
    "one-way ANOVA",
    "analysis of variance",
    "single factor",
    "F test",
    "eta squared",
    "group means",
    "p-value",
  ],
})
