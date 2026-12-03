import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "image",
  tags: [
    "qr",
    "qrcode",
    "barcode",
    "generator",
    "wifi",
    "vcard",
    "sms",
    "email",
    "calendar",
    "svg",
    "png",
  ],
  relatedGroups: ["qr-code"],
  relatedTools: [
    "bulk-barcode-label-generator",
    "qr-code-reader",
    "barcode-generator",
  ],
})
