import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  secondaryCategories: ["math"],
  relatedGroups: ["pricing-calculations"],
  relatedTools: [
    "unit-price-calculator",
    "sales-tax-calculator",
    "percentage-change-calculator",
  ],
  icon: "badge-percent",
  tags: [
    "discount",
    "sale price",
    "percent off",
    "savings",
    "double discount",
    "stacked discounts",
    "shopping",
  ],
})
