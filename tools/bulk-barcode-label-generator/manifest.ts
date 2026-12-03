import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "barcode",
  tags: [
    "bulk barcode generator from CSV",
    "barcode label maker",
    "QR code",
    "Code 128",
    "SKU",
    "Avery",
    "labels",
    "print",
  ],
  relatedGroups: ["barcode", "qr-code"],
  relatedTools: [
    "barcode-generator",
    "qr-code-generator",
    "mailing-label-printer",
    "csv-editor",
  ],
})
