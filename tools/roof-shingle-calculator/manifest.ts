import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  secondaryCategories: ["3d-cad"],
  relatedGroups: ["construction-materials"],
  icon: "house",
  tags: [
    "roof shingle calculator",
    "asphalt shingles",
    "roofing squares",
    "shingle bundles",
    "starter strips",
    "hip and ridge caps",
    "roofing materials",
  ],
  relatedTools: [
    "roof-pitch-calculator",
    "area-calculator",
    "siding-calculator",
    "unit-converter",
  ],
})
