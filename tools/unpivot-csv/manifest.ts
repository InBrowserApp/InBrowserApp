import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  icon: "table-2",
  relatedGroups: ["spreadsheet-data"],
  tags: [
    "unpivot CSV",
    "wide to long",
    "melt data",
    "unpivot columns",
    "spreadsheet rows",
    "reshape table",
    "TSV",
    "Excel",
  ],
  relatedTools: [
    "pivot-table-generator",
    "csv-transposer",
    "csv-editor",
    "spreadsheet-data-export",
  ],
})
