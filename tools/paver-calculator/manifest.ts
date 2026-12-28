import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  secondaryCategories: ["3d-cad"],
  icon: "grid-3x3",
  tags: [
    "paver calculator",
    "patio pavers",
    "paving slabs",
    "block paving",
    "paver base",
    "gravel",
    "bedding sand",
    "edging",
    "walkway",
  ],
  relatedGroups: ["construction-materials"],
  relatedTools: [
    "gravel-calculator",
    "tile-layout-planner",
    "area-calculator",
    "concrete-calculator",
  ],
})
