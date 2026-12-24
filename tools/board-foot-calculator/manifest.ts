import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  secondaryCategories: ["3d-cad"],
  icon: "layers",
  relatedGroups: ["numeric-calculations"],
  relatedTools: [
    "cut-list-optimizer",
    "volume-calculator",
    "metal-weight-calculator",
    "unit-converter",
  ],
  tags: [
    "board foot calculator",
    "board feet",
    "lumber calculator",
    "BF",
    "bd ft",
    "timber volume",
    "woodworking",
    "hardwood cost",
  ],
})
