import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "barcode",
  tags: [
    "GS1 barcode parser",
    "GS1 application identifiers",
    "GS1-128",
    "GS1 DataMatrix",
    "GS1 Digital Link",
    "FNC1",
    "GTIN",
    "lot number",
  ],
  relatedGroups: ["barcode"],
  relatedTools: ["bulk-barcode-scanner", "barcode-reader", "qr-code-reader"],
})
