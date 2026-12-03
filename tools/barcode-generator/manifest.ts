import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "image",
  tags: ["barcode", "code128", "ean", "upc", "generator", "image"],
  relatedGroups: ["barcode"],
  relatedTools: [
    "bulk-barcode-label-generator",
    "barcode-reader",
    "qr-code-generator",
  ],
})
