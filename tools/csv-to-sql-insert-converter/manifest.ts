import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["developer"],
  icon: "database",
  tags: [
    "csv",
    "tsv",
    "sql",
    "insert",
    "postgresql",
    "sqlite",
    "spreadsheet",
    "database",
    "converter",
  ],
  relatedGroups: ["spreadsheet-data", "sql-workflow"],
  relatedTools: [
    "csv-editor",
    "csv-excel-to-sqlite",
    "sql-formatter-and-linter",
  ],
})
