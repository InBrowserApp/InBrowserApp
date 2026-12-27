import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["finance"],
  icon: "landmark",
  relatedGroups: ["bank-statement-conversion"],
  tags: [
    "MT940",
    "MT940 to CSV",
    "SWIFT bank statement",
    "STA file",
    "MT940 Excel",
    "bank transactions",
    "statement conversion",
  ],
  relatedTools: [
    "camt-to-csv-converter",
    "ofx-to-excel",
    "qif-to-csv-converter",
    "csv-to-xlsx-converter",
  ],
})
