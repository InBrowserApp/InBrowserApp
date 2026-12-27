import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  secondaryCategories: ["diagram", "science"],
  relatedGroups: ["data-statistics"],
  icon: "chart-bar",
  relatedTools: [
    "histogram-maker",
    "box-plot-maker",
    "violin-plot-maker",
    "standard-deviation-percentile-calculator",
  ],
  tags: [
    "stem and leaf plot maker",
    "stem-and-leaf diagram",
    "stemplot generator",
    "back-to-back stem and leaf plot",
    "split stems",
    "leaf unit",
    "ordered data",
    "median",
  ],
})
