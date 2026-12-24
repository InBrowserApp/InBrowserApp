import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  icon: "table-2",
  tags: [
    "merge excel files",
    "combine xlsx",
    "excel merger",
    "workbooks",
    "worksheets",
    "sheet tabs",
  ],
  relatedGroups: ["spreadsheet-data", "spreadsheet-conversion"],
  relatedTools: [
    "excel-workbook-splitter",
    "xlsx-viewer",
    "merge-csv-files",
    "xls-to-xlsx-converter",
  ],
})
