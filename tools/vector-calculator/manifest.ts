import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "axis-3d",
  tags: [
    "vector calculator",
    "dot product",
    "cross product",
    "scalar product",
    "angle between vectors",
    "vector magnitude",
    "vector addition",
    "determinant",
    "2D",
    "3D",
  ],
  relatedGroups: ["numeric-calculations"],
  relatedTools: [
    "distance-and-midpoint-calculator",
    "matrix-calculator",
    "unit-circle",
  ],
})
