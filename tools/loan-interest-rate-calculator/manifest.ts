import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "badge-percent",
  relatedGroups: ["interest-calculations"],
  relatedTools: [
    "loan-amortization-calculator",
    "loan-comparison-calculator",
    "auto-loan-calculator",
    "apy-calculator",
  ],
  tags: [
    "loan interest rate",
    "reverse loan calculator",
    "monthly payment",
    "implied interest rate",
    "nominal annual rate",
    "effective annual rate",
    "RATE function",
    "car loan",
  ],
})
