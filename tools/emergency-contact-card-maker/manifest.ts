import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "contact-round",
  tags: [
    "emergency contact card",
    "wallet card",
    "in case of emergency",
    "ICE contacts",
    "family meeting point",
    "printable emergency contacts",
    "PDF",
  ],
  relatedTools: [
    "vcard-generator",
    "printable-name-tag-maker",
    "business-card-maker",
    "printable-checklist-maker",
  ],
})
