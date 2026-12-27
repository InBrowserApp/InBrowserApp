import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  secondaryCategories: ["document"],
  icon: "receipt-text",
  tags: [
    "purchase order generator",
    "PO template",
    "purchase order form",
    "supplier",
    "procurement",
    "order number",
    "print",
    "PDF",
  ],
  relatedTools: [
    "invoice-receipt-generator",
    "landed-cost-calculator",
    "reorder-point-calculator",
    "pdf-viewer",
  ],
})
