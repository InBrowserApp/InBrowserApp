import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  secondaryCategories: ["math"],
  relatedGroups: ["pricing-calculations"],
  relatedTools: [
    "recipe-scaler",
    "unit-price-calculator",
    "bakers-percentage-calculator",
    "gross-margin-markup-calculator",
  ],
  icon: "receipt-text",
  tags: [
    "recipe cost calculator",
    "food cost",
    "ingredient cost",
    "cost per serving",
    "cost per portion",
    "meal prep",
    "bakery costing",
    "grocery budget",
  ],
})
