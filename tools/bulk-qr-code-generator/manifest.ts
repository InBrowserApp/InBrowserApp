import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "qr-code",
  relatedGroups: ["qr-code"],
  relatedTools: [
    "qr-code-generator",
    "bulk-barcode-label-generator",
    "bulk-barcode-scanner",
    "qr-code-reader",
  ],
  tags: [
    "bulk QR code generator",
    "batch QR codes",
    "multiple QR codes",
    "QR codes from Excel",
    "QR code ZIP",
    "PNG",
    "SVG",
    "asset tags",
    "ticket codes",
  ],
})
