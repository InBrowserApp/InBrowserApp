import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  secondaryCategories: ["3d-cad"],
  icon: "blocks",
  tags: [
    "brick calculator",
    "brick wall",
    "bricks per square meter",
    "bricks per square foot",
    "masonry",
    "mortar joint",
  ],
  relatedGroups: ["construction-materials"],
  relatedTools: [
    "area-calculator",
    "concrete-calculator",
    "paint-calculator",
    "floor-plan-measurement",
  ],
})
