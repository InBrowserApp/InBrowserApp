import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "droplets",
  relatedGroups: ["numeric-calculations"],
  tags: [
    "brine calculator",
    "salt to water ratio",
    "salt percentage",
    "vegetable fermentation",
    "pickle brine",
    "sauerkraut salt",
    "dry salting",
  ],
  relatedTools: [
    "recipe-scaler",
    "percentage-calculator",
    "bakers-percentage-calculator",
    "unit-converter",
  ],
})
