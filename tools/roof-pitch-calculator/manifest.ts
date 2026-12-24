import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  secondaryCategories: ["3d-cad"],
  icon: "house",
  relatedGroups: ["numeric-calculations"],
  relatedTools: [
    "right-triangle-calculator",
    "area-calculator",
    "board-foot-calculator",
    "unit-converter",
  ],
  tags: [
    "roof pitch calculator",
    "roof slope",
    "rise over run",
    "roof angle",
    "rafter length",
    "roof area multiplier",
    "pitch to degrees",
  ],
})
