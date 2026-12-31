import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "car",
  relatedTools: [
    "auto-loan-calculator",
    "fuel-cost-calculator",
    "ev-vs-gas-cost-calculator",
    "monthly-budget-calculator",
  ],
  tags: [
    "car ownership cost calculator",
    "total cost of ownership",
    "TCO",
    "car running costs",
    "vehicle expenses",
    "cost per mile",
    "cost per kilometer",
    "car depreciation",
    "monthly car cost",
  ],
})
