import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "spreadsheet",
  icon: "table-2",
  tags: ["csv", "tsv", "spreadsheet", "table", "editor", "sort", "filter"],
  relatedGroups: ["spreadsheet-data"],
  relatedTools: [
    "csv-to-json-converter",
    "csv-to-xlsx-converter",
    "spreadsheet-data-export",
  ],
})
