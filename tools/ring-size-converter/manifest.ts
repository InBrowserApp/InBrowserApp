import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "circle-dot",
  tags: [
    "ring size",
    "ring size chart",
    "jewelry",
    "inside diameter",
    "circumference",
    "US UK EU",
    "ring sizing",
  ],
  relatedGroups: ["unit-conversion"],
  relatedTools: ["online-ruler", "circle-calculator", "unit-converter"],
})
