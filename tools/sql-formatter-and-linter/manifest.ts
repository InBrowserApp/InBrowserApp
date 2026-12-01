import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "braces",
  tags: ["code", "sql", "formatter", "linter", "query", "database"],
  relatedGroups: ["sql-workflow", "code-formatting"],
  relatedTools: ["sqlite-to-sql", "sqlite-viewer"],
})
