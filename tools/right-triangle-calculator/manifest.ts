import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  icon: "triangle-right",
  relatedGroups: ["numeric-calculations"],
  relatedTools: [
    "dynamic-geometry",
    "unit-converter",
    "quadratic-equation-solver",
  ],
  tags: [
    "right triangle",
    "right angled triangle",
    "Pythagorean theorem",
    "hypotenuse",
    "missing side",
    "trigonometry",
    "angle",
    "area",
    "perimeter",
  ],
})
