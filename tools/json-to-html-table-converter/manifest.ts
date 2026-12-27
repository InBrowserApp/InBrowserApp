import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "json",
  secondaryCategories: ["web"],
  icon: "table-2",
  relatedTools: [
    "json-formatter",
    "json-to-markdown-table-converter",
    "csv-to-html-table-converter",
    "html-viewer",
  ],
  tags: [
    "JSON to HTML",
    "JSON array to table",
    "HTML table generator",
    "nested JSON",
    "API response",
    "JSON table viewer",
  ],
})
