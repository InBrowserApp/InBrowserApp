import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "utensils",
  tags: [
    "recipe card maker",
    "printable recipe cards",
    "recipe template",
    "4x6 recipe cards",
    "3x5 index cards",
    "recipe box",
    "blank recipe cards",
    "PDF",
  ],
  relatedTools: [
    "recipe-scaler",
    "cups-to-grams-converter",
    "weekly-meal-planner",
    "recipe-cost-calculator",
  ],
})
