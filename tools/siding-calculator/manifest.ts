import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  secondaryCategories: ["3d-cad"],
  icon: "house",
  tags: [
    "siding calculator",
    "vinyl siding",
    "exterior cladding",
    "gable area",
    "siding squares",
    "wall panels",
    "siding estimator",
  ],
  relatedGroups: ["construction-materials"],
  relatedTools: [
    "roof-pitch-calculator",
    "paint-calculator",
    "area-calculator",
    "drywall-calculator",
  ],
})
