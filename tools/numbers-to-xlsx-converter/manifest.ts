import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "spreadsheet",
  icon: "file-text",
  tags: ["numbers", "xlsx", "apple", "excel", "spreadsheet", "converter"],
  relatedGroups: ["spreadsheet-conversion"],
  relatedTools: [
    "spreadsheet-data-export",
    "xlsx-viewer",
    "ods-to-xlsx-converter",
  ],
})
