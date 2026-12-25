import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  relatedGroups: ["pricing-calculations"],
  relatedTools: [
    "percentage-change-calculator",
    "unit-price-calculator",
    "break-even-calculator",
  ],
  icon: "eye",
  tags: [
    "CPM",
    "cost per mille",
    "cost per thousand impressions",
    "advertising",
    "ad spend",
    "campaign budget",
    "impressions",
  ],
})
