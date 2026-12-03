import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "landmark",
  tags: [
    "Stripe payout reconciliation CSV",
    "automatic payouts",
    "bank statement",
    "match Stripe deposits",
    "refunds",
    "payment fees",
  ],
  relatedTools: ["csv-to-ofx-converter", "ofx-to-excel", "csv-editor"],
})
