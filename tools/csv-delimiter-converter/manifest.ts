import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  icon: "columns-2",
  relatedGroups: ["spreadsheet-data"],
  relatedTools: [
    "csv-editor",
    "csv-to-xlsx-converter",
    "csv-transposer",
    "comma-separated-list-converter",
  ],
  tags: [
    "CSV delimiter converter",
    "change CSV separator",
    "CSV to TSV",
    "TSV to CSV",
    "semicolon to comma",
    "tab delimited",
    "pipe delimited",
    "Excel CSV",
  ],
})
