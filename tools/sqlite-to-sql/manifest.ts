import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "database",
  tags: ["sqlite", "sql", "dump", "database", "schema", "export", "backup"],
  relatedGroups: ["sqlite-data", "sql-workflow"],
  relatedTools: ["sqlite-viewer", "sql-formatter-and-linter"],
})
