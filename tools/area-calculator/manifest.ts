import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "ruler",
  relatedGroups: ["numeric-calculations"],
  relatedTools: [
    "volume-calculator",
    "polygon-area-perimeter-calculator",
    "circle-calculator",
    "unit-converter",
  ],
  tags: [
    "area calculator",
    "square footage",
    "square meters",
    "rectangle",
    "triangle",
    "parallelogram",
    "trapezoid",
    "trapezium",
    "ellipse",
    "circle",
    "acres",
    "hectares",
  ],
})
