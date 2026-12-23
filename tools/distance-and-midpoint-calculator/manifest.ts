import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "ruler",
  relatedGroups: ["numeric-calculations"],
  relatedTools: [
    "slope-calculator",
    "right-triangle-calculator",
    "coordinate-plane-generator",
    "dynamic-geometry",
  ],
  tags: [
    "distance formula",
    "midpoint calculator",
    "distance between two points",
    "Euclidean distance",
    "segment length",
    "coordinates",
    "2D",
    "3D",
  ],
})
