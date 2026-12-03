import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "barcode",
  tags: [
    "ZPL viewer online",
    "ZPL to PDF",
    "Zebra Programming Language",
    "thermal printer",
    "shipping label",
    "barcode preview",
  ],
  relatedGroups: ["barcode"],
  relatedTools: [
    "bulk-barcode-label-generator",
    "mailing-label-printer",
    "barcode-reader",
  ],
})
