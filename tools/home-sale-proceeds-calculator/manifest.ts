import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "house",
  relatedTools: [
    "home-affordability-calculator",
    "mortgage-calculator",
    "loan-payoff-calculator",
    "sales-commission-calculator",
  ],
  tags: [
    "home sale proceeds calculator",
    "seller net sheet",
    "selling a house",
    "mortgage payoff",
    "closing costs",
    "real estate commission",
    "seller concessions",
    "net proceeds",
  ],
})
