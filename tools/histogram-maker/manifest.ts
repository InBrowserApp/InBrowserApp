import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  secondaryCategories: ["science", "diagram"],
  relatedGroups: ["data-statistics"],
  icon: "chart-no-axes-column-increasing",
  relatedTools: [
    "box-plot-maker",
    "standard-deviation-percentile-calculator",
    "error-bar-graph-maker",
  ],
  tags: [
    "histogram maker",
    "histogram generator",
    "frequency distribution",
    "frequency table",
    "class intervals",
    "bins",
    "grouped data",
  ],
})
