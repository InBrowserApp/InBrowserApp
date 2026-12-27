import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["finance"],
  icon: "landmark",
  relatedGroups: ["bank-statement-conversion"],
  relatedTools: [
    "qif-to-csv-converter",
    "csv-to-ofx-converter",
    "csv-editor",
    "ofx-to-excel",
  ],
  tags: [
    "CSV to QIF",
    "bank statement",
    "Quicken Interchange Format",
    "GnuCash",
    "Money Manager",
    "bank transactions",
    "TSV to QIF",
    "credit card",
  ],
})
