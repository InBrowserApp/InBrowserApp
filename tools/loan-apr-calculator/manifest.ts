import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "badge-percent",
  relatedGroups: ["interest-calculations"],
  relatedTools: [
    "loan-comparison-calculator",
    "loan-interest-rate-calculator",
    "loan-amortization-calculator",
    "apy-calculator",
  ],
  tags: [
    "loan APR calculator",
    "annual percentage rate",
    "loan fees",
    "origination fee",
    "cost of borrowing",
    "effective annual rate",
    "fixed rate loan",
    "personal loan",
  ],
})
