import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["markdown-authoring"],
  relatedTools: ["markdown-previewer", "markdown-toc-generator"],
  icon: "table-2",
  tags: ["markdown", "table", "spreadsheet", "csv", "tsv", "gfm"],
})
