import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "scale",
  relatedGroups: ["numeric-calculations"],
  relatedTools: [
    "ratio-calculator",
    "unit-converter",
    "fraction-calculator",
    "unit-price-calculator",
  ],
  tags: [
    "recipe scaler",
    "recipe converter",
    "recipe multiplier",
    "serving size calculator",
    "ingredient calculator",
    "double a recipe",
    "halve a recipe",
    "cooking fractions",
  ],
})
