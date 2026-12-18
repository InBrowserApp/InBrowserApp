import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  secondaryCategories: ["pdf"],
  icon: "grid-3x3",
  relatedTools: [
    "graph-paper-generator",
    "number-line-generator",
    "slope-calculator",
    "dynamic-geometry",
  ],
  tags: [
    "coordinate plane generator",
    "printable coordinate grid",
    "cartesian plane",
    "graph paper with axes",
    "four quadrants",
    "ordered pairs",
    "xy grid",
    "math worksheet",
  ],
})
