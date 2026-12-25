import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  secondaryCategories: ["3d-cad"],
  icon: "layers",
  tags: [
    "flooring calculator",
    "laminate",
    "vinyl plank",
    "hardwood",
    "floor area",
    "boxes",
    "flooring cost",
  ],
  relatedGroups: ["construction-materials"],
  relatedTools: [
    "floor-plan-measurement",
    "area-calculator",
    "tile-layout-planner",
    "paint-calculator",
  ],
})
