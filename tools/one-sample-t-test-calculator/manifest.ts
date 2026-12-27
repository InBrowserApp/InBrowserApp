import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  relatedGroups: ["data-statistics"],
  relatedTools: [
    "two-sample-t-test-calculator",
    "paired-t-test-calculator",
    "confidence-interval-calculator",
    "standard-deviation-percentile-calculator",
  ],
  icon: "goal",
  tags: [
    "one-sample t-test",
    "single sample t test",
    "Student's t-test",
    "hypothesized mean",
    "summary statistics",
    "one-tailed test",
    "two-tailed test",
    "p-value",
  ],
})
