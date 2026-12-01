import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "spreadsheet",
  icon: "file-text",
  tags: ["ods", "xlsx", "opendocument", "excel", "spreadsheet", "converter"],
  relatedGroups: ["spreadsheet-conversion"],
  relatedTools: ["ods-to-xlsx-converter", "xlsx-viewer"],
})
