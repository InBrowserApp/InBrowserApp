import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  icon: "pizza",
  relatedGroups: ["numeric-calculations"],
  relatedTools: [
    "bakers-percentage-calculator",
    "recipe-scaler",
    "cake-pan-converter",
    "unit-converter",
  ],
  tags: [
    "pizza dough calculator",
    "pizza dough ball weight",
    "pizza hydration",
    "pizza dough recipe",
    "pizza size",
    "baker's percentages",
  ],
})
