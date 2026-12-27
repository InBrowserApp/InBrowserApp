import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  relatedGroups: ["data-statistics"],
  icon: "split",
  relatedTools: [
    "probability-distribution-calculator",
    "percentage-calculator",
    "confidence-interval-calculator",
  ],
  tags: [
    "Bayes theorem",
    "Bayes rule",
    "conditional probability",
    "posterior probability",
    "prior probability",
    "base rate",
    "false positive",
    "positive predictive value",
  ],
})
