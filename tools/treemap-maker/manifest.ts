import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "diagram",
  secondaryCategories: ["spreadsheet", "math"],
  icon: "layout-grid",
  relatedGroups: ["data-statistics"],
  relatedTools: [
    "pie-chart-maker",
    "bar-chart-maker",
    "heatmap-maker",
    "pivot-table-generator",
  ],
  tags: [
    "treemap maker",
    "tree map chart",
    "hierarchical data",
    "nested rectangles",
    "part to whole",
    "proportional area",
    "csv",
    "spreadsheet",
  ],
})
