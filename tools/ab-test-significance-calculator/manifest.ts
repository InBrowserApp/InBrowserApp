import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  relatedGroups: ["data-statistics"],
  icon: "split",
  relatedTools: [
    "survey-sample-size-calculator",
    "probability-distribution-calculator",
    "percentage-calculator",
  ],
  tags: [
    "A/B testing",
    "split test",
    "statistical significance",
    "conversion rate",
    "relative lift",
    "p-value",
    "two-proportion z-test",
  ],
})
