import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  secondaryCategories: ["spreadsheet"],
  icon: "layout-grid",
  tags: [
    "sqlite",
    "sql",
    "db",
    "database",
    "query",
    "table",
    "schema",
    "csv",
    "json",
    "viewer",
    "offline",
  ],
  relatedGroups: ["sqlite-data"],
  relatedTools: ["sqlite-to-sql", "csv-excel-to-sqlite"],
})
