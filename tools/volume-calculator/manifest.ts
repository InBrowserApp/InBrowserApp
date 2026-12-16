import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  secondaryCategories: ["3d-cad"],
  icon: "box",
  relatedGroups: ["numeric-calculations"],
  relatedTools: ["unit-converter", "circle-calculator", "concrete-calculator"],
  tags: [
    "volume calculator",
    "box volume",
    "rectangular prism",
    "cube",
    "cylinder",
    "cone",
    "square pyramid",
    "sphere",
    "capacity",
    "liters",
    "gallons",
    "cubic feet",
  ],
})
