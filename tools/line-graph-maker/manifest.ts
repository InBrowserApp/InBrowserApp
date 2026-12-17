import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "diagram",
  secondaryCategories: ["math", "spreadsheet"],
  relatedGroups: ["data-statistics"],
  icon: "chart-line",
  relatedTools: [
    "bar-chart-maker",
    "pie-chart-maker",
    "error-bar-graph-maker",
    "csv-editor",
  ],
  tags: [
    "line graph maker",
    "line chart maker",
    "line graph generator",
    "multiple lines",
    "plot spreadsheet data",
    "trend chart",
    "time series",
  ],
})
