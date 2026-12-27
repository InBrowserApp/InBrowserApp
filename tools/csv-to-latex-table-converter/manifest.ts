import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["document"],
  icon: "table-2",
  relatedGroups: ["spreadsheet-data"],
  tags: [
    "CSV to LaTeX",
    "Excel to LaTeX table",
    "TSV",
    "tabular",
    "booktabs",
    "Overleaf",
    "LaTeX table generator",
  ],
  relatedTools: [
    "latex-previewer",
    "csv-editor",
    "spreadsheet-data-export",
    "markdown-table-editor",
  ],
})
