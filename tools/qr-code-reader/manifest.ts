import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "image",
  tags: [
    "qr",
    "qrcode",
    "reader",
    "scanner",
    "decoder",
    "image",
    "camera",
    "offline",
  ],
  relatedGroups: ["qr-code"],
  relatedTools: ["qr-code-generator", "barcode-reader"],
})
