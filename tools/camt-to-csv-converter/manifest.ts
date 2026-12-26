import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["finance"],
  icon: "landmark",
  tags: [
    "CAMT.053",
    "ISO 20022",
    "CAMT to CSV",
    "bank transactions",
    "statement",
    "XML bank statement",
    "Excel",
  ],
  relatedGroups: ["bank-statement-conversion"],
  relatedTools: [
    "ofx-to-excel",
    "csv-editor",
    "csv-to-xlsx-converter",
    "qif-to-csv-converter",
  ],
})
