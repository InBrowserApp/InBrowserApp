import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  relatedGroups: ["data-statistics"],
  relatedTools: [
    "standard-deviation-percentile-calculator",
    "survey-sample-size-calculator",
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
