import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "table-2",
  relatedGroups: ["data-statistics"],
  relatedTools: [
    "fishers-exact-test-calculator",
    "confidence-interval-calculator",
    "ab-test-significance-calculator",
    "mcnemar-test-calculator",
  ],
  tags: [
    "relative risk",
    "risk ratio",
    "odds ratio",
    "risk difference",
    "95% confidence interval",
    "2x2 contingency table",
    "RR",
    "OR",
  ],
})
