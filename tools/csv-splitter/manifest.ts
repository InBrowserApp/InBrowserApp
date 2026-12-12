import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "spreadsheet",
  icon: "split",
  tags: [
    "csv",
    "split csv",
    "split csv file by rows",
    "row limit",
    "split csv by file size",
    "mb",
    "kb",
    "header",
    "zip",
  ],
  relatedTools: [
    "merge-csv-files",
    "join-csv-files",
    "csv-editor",
    "csv-random-sampler",
  ],
})
