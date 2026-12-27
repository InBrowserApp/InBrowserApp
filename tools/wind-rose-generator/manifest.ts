import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "diagram",
  secondaryCategories: ["science", "spreadsheet"],
  relatedGroups: ["data-statistics"],
  icon: "wind",
  relatedTools: [
    "crosswind-calculator",
    "histogram-maker",
    "radar-chart-maker",
    "unit-converter",
  ],
  tags: [
    "wind rose generator",
    "wind rose diagram",
    "windrose plot",
    "wind direction frequency",
    "wind speed distribution",
    "wind sectors",
    "meteorology",
  ],
})
