import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "house",
  relatedTools: [
    "mortgage-calculator",
    "refinance-calculator",
    "loan-payoff-calculator",
    "home-affordability-calculator",
  ],
  tags: [
    "loan to value",
    "mortgage LTV calculator",
    "combined LTV",
    "CLTV",
    "home equity",
    "second mortgage",
    "HELOC",
    "property value",
    "mortgage balance",
    "negative equity",
    "refinancing",
  ],
})
