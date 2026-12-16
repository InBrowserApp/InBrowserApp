import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  secondaryCategories: ["3d-cad"],
  icon: "box",
  relatedGroups: ["numeric-calculations"],
  relatedTools: [
    "floor-plan-measurement",
    "unit-converter",
    "tile-layout-planner",
  ],
  tags: [
    "concrete calculator",
    "concrete volume",
    "slab",
    "footing",
    "post hole",
    "column",
    "cubic yards",
    "concrete bags",
  ],
})
