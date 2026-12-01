import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "spreadsheet",
  icon: "file-text",
  tags: ["csv", "tsv", "xlsx", "excel", "spreadsheet", "converter"],
  relatedGroups: ["spreadsheet-conversion"],
  relatedTools: ["xlsx-viewer", "csv-editor"],
})
