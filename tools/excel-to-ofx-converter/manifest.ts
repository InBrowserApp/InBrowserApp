import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["finance"],
  icon: "landmark",
  tags: [
    "excel",
    "xlsx",
    "xls",
    "ofx",
    "bank",
    "statement",
    "transactions",
    "accounting",
    "converter",
  ],
  relatedGroups: ["bank-statement-conversion"],
  relatedTools: ["csv-to-ofx-converter", "xlsx-viewer"],
})
