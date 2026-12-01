import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "random",
  relatedGroups: ["barcode"],
  relatedTools: ["barcode-generator", "barcode-reader"],
  icon: "barcode",
  tags: [
    "random",
    "upc",
    "upc-a",
    "gtin-12",
    "generator",
    "barcode",
    "checksum",
  ],
})
