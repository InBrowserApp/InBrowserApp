import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "spreadsheet",
  icon: "file-text",
  tags: [
    "xlsx",
    "excel",
    "csv",
    "tsv",
    "xls",
    "xlsb",
    "ods",
    "numbers",
    "wps",
    "spreadsheet",
    "table",
    "viewer",
    "reader",
    "document",
    "offline",
  ],
  relatedGroups: ["spreadsheet-data"],
  relatedTools: [
    "excel-workbook-splitter",
    "spreadsheet-data-export",
    "csv-editor",
    "xlsx-to-ods-converter",
  ],
})
