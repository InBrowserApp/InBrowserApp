import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  icon: "scale",
  tags: [
    "cups to grams",
    "grams to cups",
    "ingredient converter",
    "baking measurements",
    "flour",
    "sugar",
    "butter",
    "US cup",
    "metric cup",
    "cooking conversion",
  ],
  relatedTools: [
    "recipe-scaler",
    "bakers-percentage-calculator",
    "unit-converter",
    "fraction-calculator",
  ],
})
