import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "chart-line",
  relatedTools: [
    "customer-churn-rate-calculator",
    "customer-lifetime-value-calculator",
    "percentage-change-calculator",
    "cash-runway-calculator",
  ],
  tags: [
    "net revenue retention",
    "gross revenue retention",
    "NRR calculator",
    "GRR calculator",
    "net dollar retention",
    "SaaS",
    "MRR",
    "ARR",
    "revenue churn",
    "subscription revenue",
  ],
})
