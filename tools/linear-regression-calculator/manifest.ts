import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  relatedGroups: ["math-calculators", "data-statistics"],
  relatedTools: [
    "standard-deviation-percentile-calculator",
    "percentage-change-calculator",
  ],
  icon: "activity",
  tags: [
    "linear regression",
    "least squares",
    "scatter plot",
    "line of best fit",
    "slope",
    "intercept",
    "r squared",
  ],
})
