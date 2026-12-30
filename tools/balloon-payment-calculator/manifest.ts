import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "landmark",
  relatedGroups: ["interest-calculations"],
  tags: [
    "balloon payment calculator",
    "balloon loan",
    "balloon mortgage",
    "final payment",
    "loan maturity",
    "remaining balance",
    "amortization",
  ],
  relatedTools: [
    "loan-amortization-calculator",
    "refinance-calculator",
    "loan-payoff-calculator",
    "loan-comparison-calculator",
  ],
})
