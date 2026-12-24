import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "json",
  secondaryCategories: ["text"],
  icon: "table-2",
  relatedGroups: ["markdown-authoring"],
  relatedTools: [
    "markdown-table-editor",
    "json-to-csv-converter",
    "json-to-excel-converter",
    "json-formatter",
  ],
  tags: [
    "JSON to Markdown",
    "JSON array to table",
    "GitHub Flavored Markdown",
    "GFM",
    "nested JSON",
    "README",
    "API documentation",
  ],
})
