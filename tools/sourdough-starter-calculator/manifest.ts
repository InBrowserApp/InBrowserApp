import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "wheat",
  relatedGroups: ["numeric-calculations"],
  relatedTools: [
    "bakers-percentage-calculator",
    "recipe-scaler",
    "ratio-calculator",
    "cups-to-grams-converter",
  ],
  tags: [
    "sourdough starter",
    "feeding ratio",
    "levain",
    "starter build",
    "bread",
    "baking",
    "flour",
    "water",
  ],
})
