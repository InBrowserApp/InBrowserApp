import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  secondaryCategories: ["3d-cad"],
  icon: "door-stairwell",
  relatedGroups: ["numeric-calculations"],
  relatedTools: ["concrete-calculator", "stair-calculator", "unit-converter"],
  tags: [
    "concrete steps calculator",
    "concrete stairs calculator",
    "porch steps",
    "landing",
    "concrete volume",
    "cubic yards",
    "bags of concrete",
  ],
})
