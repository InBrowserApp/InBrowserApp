import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "credit-card",
  relatedGroups: ["pricing-calculations"],
  relatedTools: [
    "sales-tax-calculator",
    "gross-margin-markup-calculator",
    "freelance-rate-calculator",
    "stripe-payout-reconciliation",
  ],
  tags: [
    "payment processing",
    "transaction fee",
    "card payment",
    "fixed fee",
    "net payout",
    "reverse fee",
    "PayPal",
    "Stripe",
  ],
})
