import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "spreadsheet",
  icon: "merge",
  tags: [
    "csv",
    "tsv",
    "merge csv files",
    "append rows",
    "combine csv",
    "column headers",
    "concatenate",
  ],
  relatedTools: [
    "join-csv-files",
    "csv-splitter",
    "csv-editor",
    "compare-excel-csv",
  ],
})
