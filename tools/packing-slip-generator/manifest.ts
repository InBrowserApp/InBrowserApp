import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "box",
  tags: [
    "packing slip generator",
    "packing list",
    "delivery note",
    "shipping",
    "parcel",
    "SKU",
    "print",
    "PDF",
  ],
  relatedTools: [
    "invoice-receipt-generator",
    "purchase-order-generator",
    "pdf-viewer",
  ],
})
