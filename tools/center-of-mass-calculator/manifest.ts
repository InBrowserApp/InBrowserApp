import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  secondaryCategories: ["math"],
  icon: "axis-3d",
  tags: [
    "center of mass",
    "centre of mass",
    "center of gravity",
    "balance point",
    "point masses",
    "mass distribution",
    "1D 2D 3D",
    "weighted coordinates",
  ],
  relatedTools: [
    "weighted-average-calculator",
    "torque-calculator",
    "vector-calculator",
    "distance-and-midpoint-calculator",
  ],
})
