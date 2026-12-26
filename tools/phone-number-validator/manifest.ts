import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  icon: "phone",
  relatedTools: [
    "phone-number-extractor",
    "whatsapp-link-generator",
    "vcard-generator",
  ],
  tags: [
    "phone number checker",
    "phone number formatter",
    "international telephone number",
    "E.164",
    "country calling code",
    "national number",
    "tel URI",
  ],
})
