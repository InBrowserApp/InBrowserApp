import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  icon: "table-2",
  relatedGroups: ["spreadsheet-data"],
  relatedTools: [
    "merge-csv-files",
    "csv-editor",
    "compare-excel-csv",
    "csv-splitter",
  ],
  tags: [
    "remove duplicates",
    "CSV deduplication",
    "unique rows",
    "duplicate records",
    "remove duplicate rows",
    "TSV",
    "key columns",
  ],
})
