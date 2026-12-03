import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "spreadsheet",
  icon: "file-diff",
  relatedGroups: ["spreadsheet-comparison"],
  relatedTools: ["csv-editor", "xlsx-viewer", "spreadsheet-data-export"],
  tags: ["excel", "xlsx", "xls", "csv", "compare", "diff", "key", "sku"],
})
