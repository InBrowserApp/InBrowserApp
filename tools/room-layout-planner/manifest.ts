import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "3d-cad",
  secondaryCategories: ["diagram"],
  icon: "drafting-compass",
  tags: [
    "room layout",
    "furniture layout",
    "floor plan",
    "door swing",
    "walkway clearance",
    "furniture dimensions",
  ],
  relatedTools: ["floor-plan-measurement", "tile-layout-planner"],
})
