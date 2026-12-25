import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "chart-pie",
  relatedTools: ["recipe-scaler", "cups-to-grams-converter", "bmr-calculator"],
  tags: [
    "macros to calories",
    "grams to calories",
    "macronutrient calculator",
    "carbohydrate",
    "protein",
    "fat",
    "kcal per serving",
    "macro percentages",
    "nutrition",
  ],
})
