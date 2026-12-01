import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "contact-round",
  tags: [
    "vcard",
    "vcf",
    "contact",
    "contact card",
    "address book",
    "generator",
  ],
  relatedGroups: ["vcard-contacts"],
  relatedTools: ["vcard-csv-converter", "vcf-merger"],
})
