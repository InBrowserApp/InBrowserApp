import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  secondaryCategories: ["diagram", "spreadsheet"],
  relatedGroups: ["data-statistics"],
  icon: "chart-line",
  relatedTools: [
    "pareto-chart-maker",
    "histogram-maker",
    "box-plot-maker",
    "weighted-average-calculator",
  ],
  tags: [
    "Gini coefficient",
    "Lorenz curve",
    "Gini index",
    "income inequality",
    "decile shares",
    "frequency table",
    "wealth distribution",
  ],
})
