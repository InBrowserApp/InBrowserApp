import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["web"],
  icon: "table-2",
  relatedGroups: ["spreadsheet-data"],
  relatedTools: [
    "csv-editor",
    "markdown-table-editor",
    "spreadsheet-data-export",
    "html-entity-encoder-decoder",
  ],
  tags: [
    "CSV to HTML",
    "TSV to HTML",
    "Excel to HTML table",
    "HTML table generator",
    "table headers",
    "spreadsheet to HTML",
    "table caption",
  ],
})
