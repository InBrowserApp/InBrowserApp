import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "landmark",
  relatedGroups: ["interest-calculations"],
  tags: [
    "interest-only loan calculator",
    "interest only mortgage",
    "interest-only period",
    "monthly payment increase",
    "principal and interest",
    "amortization",
  ],
  relatedTools: [
    "loan-amortization-calculator",
    "mortgage-calculator",
    "refinance-calculator",
    "balloon-payment-calculator",
  ],
})
