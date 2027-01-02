import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "contact-round",
  tags: [
    "VCF duplicate contact finder",
    "duplicate contacts",
    "vCard",
    "phone book",
    "duplicate phone numbers",
    "email address",
    "remove duplicates",
    "address book",
  ],
  relatedGroups: ["vcard-contacts"],
  relatedTools: [
    "vcf-merger",
    "vcf-splitter",
    "vcard-csv-converter",
    "vcf-birthdays-to-ics",
  ],
})
