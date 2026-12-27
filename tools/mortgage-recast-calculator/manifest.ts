import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "house",
  relatedGroups: ["interest-calculations"],
  relatedTools: [
    "loan-payoff-calculator",
    "refinance-calculator",
    "loan-amortization-calculator",
    "mortgage-calculator",
  ],
  tags: [
    "mortgage recast",
    "recast calculator",
    "mortgage reamortization",
    "lump sum mortgage payment",
    "reduce monthly payment",
    "principal curtailment",
    "partial prepayment",
  ],
})
