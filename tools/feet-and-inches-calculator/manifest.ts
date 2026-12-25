import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  secondaryCategories: ["3d-cad"],
  icon: "ruler",
  tags: [
    "feet and inches calculator",
    "add lengths",
    "subtract measurements",
    "inch fractions",
    "decimal feet",
    "tape measure",
    "woodworking",
  ],
  relatedGroups: ["numeric-calculations"],
  relatedTools: [
    "fraction-calculator",
    "unit-converter",
    "cut-list-optimizer",
    "board-foot-calculator",
  ],
})
