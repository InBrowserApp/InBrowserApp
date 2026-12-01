import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  relatedGroups: ["financial-calculators", "unit-conversion"],
  relatedTools: ["unit-converter", "sales-tax-calculator"],
  icon: "box",
  tags: [
    "unit price",
    "shopping",
    "price comparison",
    "multipack",
    "price per unit",
  ],
})
