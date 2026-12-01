import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["markdown-authoring"],
  relatedTools: [
    "markdown-toc-generator",
    "markdown-table-editor",
    "markdown-to-html-converter",
  ],
  icon: "file-text",
  tags: ["document", "markdown", "preview"],
})
