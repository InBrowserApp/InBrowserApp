import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  secondaryCategories: ["3d-cad"],
  icon: "grid-3x3",
  tags: [
    "grout calculator",
    "tile grout",
    "grout coverage",
    "how much grout",
    "grout consumption",
    "tile joints",
    "grout bags",
  ],
  relatedGroups: ["construction-materials"],
  relatedTools: [
    "tile-layout-planner",
    "flooring-calculator",
    "area-calculator",
    "floor-plan-measurement",
  ],
})
