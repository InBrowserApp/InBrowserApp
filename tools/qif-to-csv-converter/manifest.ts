import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["finance"],
  icon: "landmark",
  tags: [
    "QIF",
    "Quicken Interchange Format",
    "QIF to CSV",
    "bank transactions",
    "statement",
    "split transactions",
    "Excel",
  ],
  relatedGroups: ["bank-statement-conversion"],
  relatedTools: [
    "ofx-to-excel",
    "csv-editor",
    "csv-to-xlsx-converter",
    "csv-to-ofx-converter",
  ],
})
