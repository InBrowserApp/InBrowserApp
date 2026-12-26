import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  icon: "split",
  tags: [
    "split Excel by column value",
    "split worksheet into files",
    "group rows",
    "Excel splitter",
    "XLSX",
    "ZIP",
  ],
  relatedGroups: ["spreadsheet-data"],
  relatedTools: [
    "excel-workbook-splitter",
    "combine-excel-sheets",
    "csv-splitter",
    "xlsx-viewer",
  ],
})
