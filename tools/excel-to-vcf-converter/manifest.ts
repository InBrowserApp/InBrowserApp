import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["document"],
  icon: "contact-round",
  tags: [
    "Excel to VCF",
    "Excel to vCard",
    "XLSX to VCF",
    "XLS to VCF",
    "contact list",
    "phone contacts",
    "address book",
    "column mapping",
  ],
  relatedGroups: ["vcard-contacts"],
  relatedTools: [
    "vcard-csv-converter",
    "vcf-merger",
    "vcf-splitter",
    "vcard-generator",
  ],
})
