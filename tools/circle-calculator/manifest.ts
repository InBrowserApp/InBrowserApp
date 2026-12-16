import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  icon: "radius",
  relatedGroups: ["numeric-calculations"],
  relatedTools: [
    "right-triangle-calculator",
    "unit-converter",
    "dynamic-geometry",
  ],
  tags: [
    "circle",
    "circle area",
    "radius",
    "diameter",
    "circumference",
    "perimeter",
    "pi",
    "geometry",
  ],
})
