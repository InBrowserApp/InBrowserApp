import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "developer",
  secondaryCategories: ["spreadsheet"],
  icon: "database",
  relatedGroups: ["sql-workflow"],
  relatedTools: [
    "sql-formatter-and-linter",
    "comma-separated-list-converter",
    "csv-to-sql-insert-converter",
    "sqlite-viewer",
  ],
  tags: [
    "SQL IN clause",
    "SQL WHERE IN",
    "SQL NOT IN",
    "Excel column to SQL",
    "quote SQL list",
    "SQL string literals",
    "SQLite",
    "PostgreSQL",
  ],
})
