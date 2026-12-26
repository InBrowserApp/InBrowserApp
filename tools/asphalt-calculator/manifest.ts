import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  secondaryCategories: ["3d-cad"],
  icon: "layers",
  relatedGroups: ["construction-materials"],
  relatedTools: [
    "gravel-calculator",
    "area-calculator",
    "concrete-calculator",
    "density-calculator",
  ],
  tags: [
    "asphalt calculator",
    "asphalt tonnage",
    "hot mix asphalt",
    "blacktop",
    "tarmac",
    "driveway paving",
    "asphalt coverage",
    "pounds per square yard",
    "compacted thickness",
    "material cost",
  ],
})
