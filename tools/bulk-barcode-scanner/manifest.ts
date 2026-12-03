import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  secondaryCategories: ["pdf"],
  icon: "scan-line",
  tags: [
    "bulk QR code scanner",
    "scan barcodes to CSV",
    "extract barcodes from PDF",
    "barcode reader",
    "batch scan",
    "inventory",
    "ticket",
  ],
  relatedGroups: ["barcode", "qr-code"],
  relatedTools: [
    "barcode-reader",
    "qr-code-reader",
    "bulk-barcode-label-generator",
  ],
})
