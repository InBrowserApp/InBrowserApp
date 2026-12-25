import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  icon: "split",
  tags: [
    "VCF splitter",
    "split vCard",
    "contacts",
    "address book",
    "separate VCF files",
    "contact export",
    "ZIP",
  ],
  relatedGroups: ["vcard-contacts"],
  relatedTools: ["vcf-merger", "vcard-csv-converter", "vcard-generator"],
})
