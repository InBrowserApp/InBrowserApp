import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["developer"],
  icon: "database",
  tags: [
    "csv",
    "excel",
    "xlsx",
    "xls",
    "spreadsheet",
    "sqlite",
    "sql",
    "database",
    "converter",
    "offline",
  ],
  relatedGroups: ["sqlite-data"],
  relatedTools: ["sqlite-viewer", "sqlite-to-sql", "csv-editor"],
})
