import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["finance"],
  icon: "landmark",
  tags: [
    "csv",
    "ofx",
    "bank",
    "statement",
    "transactions",
    "accounting",
    "converter",
  ],
  relatedGroups: ["bank-statement-conversion"],
  relatedTools: ["excel-to-ofx-converter", "csv-editor"],
})
