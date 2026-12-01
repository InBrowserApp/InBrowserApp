import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "contact-round",
  tags: [
    "vcf",
    "vcard",
    "contacts",
    "address book",
    "merge",
    "combine",
    "deduplicate",
  ],
  relatedGroups: ["vcard-contacts"],
  relatedTools: ["vcard-generator", "vcard-csv-converter"],
})
