import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  icon: "table-2",
  relatedGroups: ["spreadsheet-data"],
  relatedTools: [
    "csv-editor",
    "csv-duplicate-remover",
    "spreadsheet-data-export",
    "merge-csv-files",
  ],
  tags: [
    "pivot table generator",
    "CSV pivot table",
    "crosstab",
    "group by",
    "summarize data",
    "frequency table",
    "Excel",
    "TSV",
  ],
})
