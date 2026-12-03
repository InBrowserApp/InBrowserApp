import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  relatedGroups: ["pricing-calculations"],
  relatedTools: ["invoice-receipt-generator"],
  icon: "calculator",
  tags: [
    "sales tax",
    "VAT",
    "GST",
    "tax inclusive",
    "tax exclusive",
    "reverse tax",
  ],
})
