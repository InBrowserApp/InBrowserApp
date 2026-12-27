import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  relatedGroups: ["data-statistics"],
  icon: "split",
  relatedTools: [
    "ab-test-significance-calculator",
    "percentage-change-calculator",
    "survey-sample-size-calculator",
  ],
  tags: [
    "A/B test sample size",
    "statistical power",
    "minimum detectable effect",
    "conversion rate",
    "two proportions",
    "split test duration",
    "visitors per variant",
  ],
})
