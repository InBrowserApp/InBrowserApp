import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "users-round",
  relatedTools: [
    "percentage-change-calculator",
    "cpc-cpa-calculator",
    "roas-calculator",
    "weighted-average-calculator",
  ],
  tags: [
    "customer churn",
    "customer retention rate",
    "attrition",
    "subscription cancellations",
    "SaaS",
    "membership",
    "lost customers",
  ],
})
