import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  secondaryCategories: ["science", "diagram"],
  relatedGroups: ["data-statistics"],
  icon: "chart-candlestick",
  relatedTools: [
    "standard-deviation-percentile-calculator",
    "error-bar-graph-maker",
    "linear-regression-calculator",
  ],
  tags: [
    "box plot maker",
    "box and whisker plot",
    "boxplot generator",
    "five number summary",
    "quartiles",
    "outliers",
    "interquartile range",
    "IQR",
  ],
})
