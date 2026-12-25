import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "mail",
  relatedGroups: ["vcard-contacts"],
  relatedTools: [
    "mailto-link-generator",
    "vcard-generator",
    "business-card-maker",
    "online-signature-maker",
  ],
  tags: [
    "email signature generator",
    "email footer",
    "HTML signature",
    "Gmail signature",
    "Outlook signature",
    "email signature template",
    "contact details",
  ],
})
