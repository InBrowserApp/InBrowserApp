import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  secondaryCategories: ["3d-cad"],
  icon: "chart-no-axes-column-increasing",
  relatedGroups: ["numeric-calculations"],
  relatedTools: [
    "right-triangle-calculator",
    "roof-pitch-calculator",
    "unit-converter",
  ],
  tags: [
    "stair calculator",
    "staircase",
    "stairs rise and run",
    "riser height",
    "tread depth",
    "stair angle",
    "Blondel formula",
  ],
})
