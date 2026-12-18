import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "contact-round",
  tags: [
    "business cards",
    "visiting card",
    "name card",
    "printable template",
    "crop marks",
    "A4",
    "US Letter",
    "PDF",
  ],
  relatedTools: ["vcard-generator", "mailing-label-printer"],
})
