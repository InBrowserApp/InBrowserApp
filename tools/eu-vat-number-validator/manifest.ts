import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  relatedTools: ["invoice-receipt-generator", "sales-tax-calculator"],
  icon: "file-text",
  tags: ["vat", "tax", "validator", "business", "finance", "eu"],
})
