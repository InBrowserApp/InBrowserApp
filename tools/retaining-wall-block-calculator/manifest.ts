import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  secondaryCategories: ["3d-cad"],
  icon: "blocks",
  relatedGroups: ["construction-materials"],
  tags: [
    "retaining wall block calculator",
    "landscape blocks",
    "cap blocks",
    "capstones",
    "segmental retaining wall",
    "blocks per course",
    "embedment",
  ],
  relatedTools: [
    "brick-calculator",
    "gravel-calculator",
    "paver-calculator",
    "soil-calculator",
  ],
})
