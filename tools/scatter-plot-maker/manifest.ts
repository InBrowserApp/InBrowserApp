import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "diagram",
  secondaryCategories: ["math", "spreadsheet"],
  icon: "chart-scatter",
  relatedGroups: ["data-statistics"],
  relatedTools: [
    "linear-regression-calculator",
    "line-graph-maker",
    "correlation-matrix-calculator",
    "error-bar-graph-maker",
  ],
  tags: [
    "scatter plot maker",
    "scatterplot generator",
    "XY graph",
    "scatter chart",
    "scatter diagram",
    "plot points",
    "grouped scatter plot",
  ],
})
