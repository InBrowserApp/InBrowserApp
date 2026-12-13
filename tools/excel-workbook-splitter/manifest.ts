import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  icon: "table-2",
  tags: [
    "excel",
    "xlsx",
    "split",
    "workbook",
    "worksheet",
    "sheets",
    "tabs",
    "zip",
  ],
  relatedGroups: ["spreadsheet-data", "spreadsheet-conversion"],
  relatedTools: [
    "xlsx-viewer",
    "spreadsheet-data-export",
    "csv-splitter",
    "xls-to-xlsx-converter",
  ],
})
