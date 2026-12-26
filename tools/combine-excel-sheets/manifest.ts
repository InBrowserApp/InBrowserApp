import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  icon: "table-2",
  tags: [
    "combine Excel sheets",
    "merge worksheets into one",
    "append rows",
    "stack sheets",
    "match headers",
    "XLSX",
  ],
  relatedGroups: ["spreadsheet-data", "spreadsheet-conversion"],
  relatedTools: [
    "merge-excel-files",
    "excel-workbook-splitter",
    "merge-csv-files",
    "xlsx-viewer",
  ],
})
