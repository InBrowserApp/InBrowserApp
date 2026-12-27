import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["developer"],
  icon: "database",
  relatedGroups: ["spreadsheet-data", "sql-workflow"],
  relatedTools: [
    "csv-to-sql-insert-converter",
    "csv-editor",
    "sqlite-viewer",
    "sql-formatter-and-linter",
  ],
  tags: [
    "SQL to CSV",
    "INSERT INTO",
    "SQL INSERT to CSV",
    "VALUES",
    "SQL seed data",
    "SQLite",
    "PostgreSQL",
    "spreadsheet",
  ],
})
