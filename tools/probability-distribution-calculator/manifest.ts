import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  relatedGroups: ["math-calculators", "data-statistics"],
  relatedTools: [
    "standard-deviation-percentile-calculator",
    "linear-regression-calculator",
  ],
  icon: "chart-no-axes-column-increasing",
  tags: [
    "probability distribution",
    "normal distribution",
    "binomial distribution",
    "poisson distribution",
    "cdf",
    "probability calculator",
  ],
})
