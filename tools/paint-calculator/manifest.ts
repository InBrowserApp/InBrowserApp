import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  secondaryCategories: ["3d-cad"],
  icon: "paint-bucket",
  tags: [
    "paint calculator",
    "paint coverage",
    "wall area",
    "how much paint",
    "room",
    "coats",
    "gallons",
    "liters",
  ],
  relatedGroups: ["numeric-calculations"],
  relatedTools: [
    "floor-plan-measurement",
    "tile-layout-planner",
    "unit-converter",
  ],
})
