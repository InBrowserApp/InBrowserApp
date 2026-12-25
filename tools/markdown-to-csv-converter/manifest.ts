import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["text"],
  icon: "table-2",
  relatedGroups: ["spreadsheet-data", "markdown-authoring"],
  relatedTools: [
    "markdown-table-editor",
    "csv-editor",
    "csv-to-xlsx-converter",
    "html-to-csv-converter",
  ],
  tags: [
    "Markdown to CSV",
    "Markdown table",
    "GitHub table",
    "GFM",
    "Excel",
    "extract tables",
    "md to csv",
  ],
})
