import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "diagram",
  secondaryCategories: ["math", "spreadsheet"],
  relatedGroups: ["data-statistics"],
  icon: "triangle",
  relatedTools: [
    "scatter-plot-maker",
    "radar-chart-maker",
    "pie-chart-maker",
    "ratio-calculator",
  ],
  tags: [
    "ternary plot maker",
    "ternary diagram",
    "triangle graph",
    "triangular plot",
    "three-component mixture",
    "compositional data",
    "barycentric coordinates",
  ],
})
