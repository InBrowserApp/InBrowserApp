import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "coins",
  relatedTools: [
    "customer-churn-rate-calculator",
    "gross-margin-markup-calculator",
    "cpc-cpa-calculator",
    "roas-calculator",
  ],
  tags: [
    "customer lifetime value",
    "CLV",
    "LTV to CAC ratio",
    "SaaS",
    "subscription revenue",
    "gross profit",
    "monthly churn",
    "ARPA",
  ],
})
