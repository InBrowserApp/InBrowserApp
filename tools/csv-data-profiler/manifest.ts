import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  icon: "chart-bar",
  relatedGroups: ["spreadsheet-data"],
  relatedTools: [
    "csv-editor",
    "csv-duplicate-remover",
    "pivot-table-generator",
    "join-csv-files",
  ],
  tags: [
    "CSV data profiler",
    "data quality",
    "column statistics",
    "missing values",
    "distinct values",
    "unique values",
    "frequency table",
    "TSV",
  ],
})
