import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  secondaryCategories: ["3d-cad"],
  icon: "layers",
  tags: [
    "drywall calculator",
    "plasterboard",
    "gypsum board",
    "sheetrock",
    "drywall sheets",
    "drywall cost",
    "wall area",
  ],
  relatedGroups: ["construction-materials"],
  relatedTools: [
    "floor-plan-measurement",
    "paint-calculator",
    "flooring-calculator",
    "area-calculator",
  ],
})
