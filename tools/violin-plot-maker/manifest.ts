import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "diagram",
  secondaryCategories: ["math", "science"],
  icon: "chart-candlestick",
  relatedGroups: ["data-statistics"],
  relatedTools: [
    "box-plot-maker",
    "histogram-maker",
    "qq-plot-maker",
    "standard-deviation-percentile-calculator",
  ],
  tags: [
    "violin plot maker",
    "violin chart",
    "kernel density estimate",
    "Gaussian KDE",
    "distribution comparison",
    "median",
    "quartiles",
  ],
})
