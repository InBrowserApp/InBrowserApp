import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "time",
  secondaryCategories: ["pdf"],
  icon: "utensils",
  relatedTools: [
    "recipe-scaler",
    "recipe-cost-calculator",
    "unit-price-calculator",
    "printable-weekly-schedule",
  ],
  tags: [
    "weekly meal planner",
    "meal plan template",
    "weekly menu",
    "grocery list",
    "shopping list",
    "meal prep",
    "printable",
    "PDF",
  ],
})
