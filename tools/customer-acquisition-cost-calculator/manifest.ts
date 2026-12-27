import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "users-round",
  relatedTools: [
    "customer-lifetime-value-calculator",
    "gross-margin-markup-calculator",
    "cpc-cpa-calculator",
    "customer-churn-rate-calculator",
  ],
  tags: [
    "CAC",
    "customer acquisition cost",
    "CAC payback period",
    "sales and marketing",
    "SaaS",
    "new MRR",
    "gross profit",
    "cost per customer",
  ],
})
