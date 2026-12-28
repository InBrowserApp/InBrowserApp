import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  relatedGroups: ["data-statistics"],
  relatedTools: [
    "probability-distribution-calculator",
    "weighted-average-calculator",
    "standard-deviation-percentile-calculator",
    "dice-probability-calculator",
  ],
  icon: "chart-bar",
  tags: [
    "expected value calculator",
    "expected return",
    "mathematical expectation",
    "discrete probability distribution",
    "random variable",
    "missing probability",
    "probability table",
    "variance",
    "standard deviation",
    "expected profit",
  ],
})
