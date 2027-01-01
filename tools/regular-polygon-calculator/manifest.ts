import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "hexagon",
  relatedGroups: ["numeric-calculations"],
  relatedTools: [
    "circle-calculator",
    "triangle-calculator",
    "dynamic-geometry",
    "polygon-area-perimeter-calculator",
  ],
  tags: [
    "regular polygon calculator",
    "hexagon",
    "pentagon",
    "octagon",
    "apothem",
    "circumradius",
    "area",
    "perimeter",
    "interior angle",
    "miter angle",
  ],
})
