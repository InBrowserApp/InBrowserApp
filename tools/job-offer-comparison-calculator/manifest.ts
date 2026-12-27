import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "scale",
  relatedTools: [
    "hourly-to-salary-calculator",
    "pay-raise-calculator",
    "monthly-budget-calculator",
    "fuel-cost-calculator",
  ],
  tags: [
    "job offer comparison",
    "compare job offers",
    "total compensation",
    "salary comparison",
    "salary negotiation",
    "employee benefits",
    "signing bonus",
    "annual compensation",
    "counteroffer",
  ],
})
