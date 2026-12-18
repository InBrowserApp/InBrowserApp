import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "barcode",
  relatedGroups: ["barcode"],
  relatedTools: [
    "barcode-generator",
    "gs1-barcode-parser",
    "bulk-barcode-label-generator",
    "random-upc-generator",
  ],
  tags: [
    "GS1 check digit calculator",
    "GTIN",
    "EAN-13",
    "EAN-8",
    "UPC-A",
    "GTIN-14",
    "SSCC",
    "GLN",
    "barcode checksum",
    "modulo 10",
  ],
})
