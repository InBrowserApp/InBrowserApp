import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "building-2",
  tags: [
    "net effective rent calculator",
    "gross rent",
    "free rent",
    "rent concessions",
    "lease incentives",
    "rent discounts",
    "apartment fees",
  ],
  relatedTools: [
    "rent-affordability-calculator",
    "prorated-rent-calculator",
    "rent-split-calculator",
    "monthly-budget-calculator",
  ],
})
