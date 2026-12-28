import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  secondaryCategories: ["diagram"],
  icon: "chart-scatter",
  relatedGroups: ["data-statistics"],
  relatedTools: [
    "histogram-maker",
    "stem-and-leaf-plot-maker",
    "box-plot-maker",
    "scatter-plot-maker",
  ],
  tags: [
    "dot plot maker",
    "stacked dot plot",
    "line plot maker",
    "number line",
    "frequency table",
    "dot diagram",
    "statistics",
    "classroom worksheet",
  ],
})
