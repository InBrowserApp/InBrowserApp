import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["web"],
  icon: "table-2",
  relatedGroups: ["spreadsheet-data"],
  relatedTools: [
    "csv-to-html-table-converter",
    "csv-editor",
    "csv-to-xlsx-converter",
    "html-to-text-converter",
  ],
  tags: [
    "HTML to CSV",
    "HTML table",
    "extract table",
    "web table",
    "spreadsheet",
    "Excel",
    "table to CSV",
  ],
})
