import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "diagram",
  secondaryCategories: ["math"],
  relatedGroups: ["data-statistics"],
  icon: "chart-bar",
  relatedTools: [
    "pie-chart-maker",
    "histogram-maker",
    "csv-editor",
    "error-bar-graph-maker",
  ],
  tags: [
    "bar chart maker",
    "bar graph maker",
    "horizontal bar chart",
    "bar chart generator",
    "compare categories",
    "negative values",
    "ranked bar graph",
  ],
})
