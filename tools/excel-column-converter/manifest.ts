import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["developer"],
  icon: "columns-2",
  tags: [
    "Excel column letter to number",
    "Excel column number to letter",
    "column index",
    "A1 reference",
    "XFD",
    "spreadsheet columns",
  ],
  relatedGroups: ["spreadsheet-data"],
  relatedTools: [
    "xlsx-viewer",
    "csv-editor",
    "csv-transposer",
    "spreadsheet-data-export",
  ],
})
