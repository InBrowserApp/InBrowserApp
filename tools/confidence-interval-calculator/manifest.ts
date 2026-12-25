import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  relatedGroups: ["data-statistics"],
  relatedTools: [
    "standard-deviation-percentile-calculator",
    "survey-sample-size-calculator",
  ],
  icon: "chart-candlestick",
  tags: [
    "confidence interval",
    "margin of error",
    "standard error",
    "sample mean",
    "proportion",
    "Student t",
    "Wilson score",
    "statistics",
  ],
})
