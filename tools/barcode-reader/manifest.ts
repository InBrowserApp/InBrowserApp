import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "image",
  tags: [
    "barcode",
    "qr",
    "qrcode",
    "reader",
    "scanner",
    "decoder",
    "image",
    "camera",
    "offline",
  ],
  relatedGroups: ["barcode"],
  relatedTools: ["barcode-generator", "qr-code-reader"],
})
