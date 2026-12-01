import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "spreadsheet",
  icon: "file-text",
  tags: ["xls", "xlsx", "excel", "spreadsheet", "converter", "local"],
  relatedGroups: ["spreadsheet-conversion"],
  relatedTools: ["xlsx-viewer", "ods-to-xlsx-converter"],
})
