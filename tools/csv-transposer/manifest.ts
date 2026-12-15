import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "spreadsheet",
  icon: "table-2",
  relatedGroups: ["spreadsheet-data"],
  relatedTools: [
    "csv-editor",
    "csv-to-xlsx-converter",
    "spreadsheet-data-export",
    "matrix-calculator",
  ],
  tags: [
    "transpose CSV",
    "transpose TSV",
    "transpose table",
    "swap rows and columns",
    "columns to rows",
    "rows to columns",
    "spreadsheet",
    "Excel",
  ],
})
