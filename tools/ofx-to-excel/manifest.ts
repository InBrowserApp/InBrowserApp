import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["finance"],
  icon: "landmark",
  tags: [
    "ofx",
    "qfx",
    "excel",
    "xlsx",
    "csv",
    "bank",
    "statement",
    "transactions",
  ],
  relatedGroups: ["bank-statement-conversion"],
  relatedTools: [
    "excel-to-ofx-converter",
    "csv-to-ofx-converter",
    "xlsx-viewer",
  ],
})
