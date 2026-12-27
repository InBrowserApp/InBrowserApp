import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "chart-pie",
  tags: [
    "equity dilution calculator",
    "startup funding",
    "founder dilution",
    "share dilution",
    "pre-money valuation",
    "post-money valuation",
    "ownership percentage",
    "cap table",
    "priced round",
  ],
  relatedTools: [
    "cash-runway-calculator",
    "percentage-change-calculator",
    "wacc-calculator",
  ],
})
