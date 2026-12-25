import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "json",
  secondaryCategories: ["developer"],
  icon: "database",
  relatedGroups: ["sql-workflow"],
  relatedTools: [
    "csv-to-sql-insert-converter",
    "json-flattener",
    "sql-formatter-and-linter",
    "json-formatter",
  ],
  tags: [
    "JSON to SQL",
    "JSON array",
    "SQL INSERT",
    "database",
    "SQLite",
    "PostgreSQL",
    "seed data",
  ],
})
