import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "diagram",
  secondaryCategories: ["spreadsheet", "math"],
  icon: "grid-3x3",
  relatedGroups: ["data-statistics"],
  relatedTools: [
    "pivot-table-generator",
    "correlation-matrix-calculator",
    "bubble-chart-maker",
    "csv-transposer",
  ],
  tags: [
    "heatmap maker",
    "heat map generator",
    "matrix heatmap",
    "color scale",
    "conditional formatting",
    "data visualization",
    "spreadsheet",
  ],
})
