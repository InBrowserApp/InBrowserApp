import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "diagram",
  secondaryCategories: ["math", "spreadsheet"],
  icon: "chart-scatter",
  relatedGroups: ["data-statistics"],
  relatedTools: [
    "scatter-plot-maker",
    "line-graph-maker",
    "ternary-plot-maker",
    "correlation-matrix-calculator",
  ],
  tags: [
    "bubble chart maker",
    "bubble plot",
    "bubble graph generator",
    "proportional circles",
    "XY chart",
    "three variables",
    "spreadsheet",
  ],
})
