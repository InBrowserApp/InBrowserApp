import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "web",
  icon: "messages-square",
  relatedGroups: ["urls", "qr-code"],
  relatedTools: [
    "qr-code-generator",
    "mailto-link-generator",
    "vcard-generator",
    "whatsapp-chat-viewer",
  ],
  tags: [
    "WhatsApp link generator",
    "click to chat",
    "wa.me",
    "WhatsApp QR code",
    "prefilled message",
    "WhatsApp Business",
    "chat link",
  ],
})
