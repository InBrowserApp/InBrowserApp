import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  secondaryCategories: ["3d-cad"],
  icon: "cylinder",
  relatedGroups: ["construction-materials"],
  relatedTools: [
    "grout-calculator",
    "tile-layout-planner",
    "epoxy-resin-calculator",
    "floor-plan-measurement",
  ],
  tags: [
    "caulk calculator",
    "sealant calculator",
    "silicone sealant",
    "cartridge coverage",
    "joint sealant",
    "caulking tubes",
    "bead diameter",
    "caulk coverage",
    "sealant consumption",
  ],
})
