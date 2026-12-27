import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "house",
  relatedTools: [
    "mortgage-calculator",
    "rent-affordability-calculator",
    "home-sale-proceeds-calculator",
    "home-affordability-calculator",
  ],
  tags: [
    "rent vs buy calculator",
    "rent or buy a home",
    "renting vs buying",
    "rent vs mortgage",
    "break even year",
    "down payment",
    "home appreciation",
    "closing costs",
    "opportunity cost",
  ],
})
