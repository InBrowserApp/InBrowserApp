import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "wheat",
  relatedGroups: ["numeric-calculations"],
  relatedTools: [
    "recipe-scaler",
    "ratio-calculator",
    "unit-converter",
    "coffee-to-water-ratio-calculator",
  ],
  tags: [
    "baker's percentage calculator",
    "baker's math",
    "bread hydration calculator",
    "dough hydration",
    "pizza dough calculator",
    "flour water ratio",
    "dough weight",
  ],
})
