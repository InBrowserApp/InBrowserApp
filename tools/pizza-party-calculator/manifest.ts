import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "pizza",
  relatedTools: [
    "pizza-dough-calculator",
    "bill-splitter",
    "recipe-scaler",
    "tip-calculator",
  ],
  tags: [
    "pizza party calculator",
    "how many pizzas to order",
    "slices per person",
    "pizza for a group",
    "pizza cost",
    "party food",
    "pizza slices",
    "party planning",
  ],
})
