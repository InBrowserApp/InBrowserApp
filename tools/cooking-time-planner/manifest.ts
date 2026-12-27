import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "time",
  icon: "utensils",
  relatedTools: [
    "timer",
    "oven-temperature-converter",
    "recipe-scaler",
    "weekly-meal-planner",
  ],
  tags: [
    "cooking time planner",
    "cooking schedule",
    "dinner timing calculator",
    "meal timeline",
    "roast dinner planner",
    "holiday cooking",
    "serving time",
    "multiple dishes",
  ],
})
