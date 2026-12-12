import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "spreadsheet",
  icon: "merge",
  tags: ["csv", "join", "merge", "lookup", "key", "column", "sku", "unmatched"],
  relatedGroups: ["spreadsheet-comparison"],
  relatedTools: [
    "merge-csv-files",
    "compare-excel-csv",
    "csv-editor",
    "csv-excel-to-sqlite",
  ],
})
