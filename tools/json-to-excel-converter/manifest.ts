import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["json"],
  icon: "table-2",
  tags: [
    "json",
    "excel",
    "xlsx",
    "spreadsheet",
    "nested",
    "flatten",
    "converter",
  ],
  relatedGroups: ["spreadsheet-data"],
  relatedTools: ["xlsx-viewer", "json-to-csv-converter"],
})
