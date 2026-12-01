import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["markdown-authoring"],
  relatedTools: ["markdown-previewer", "markdown-to-html-converter"],
  icon: "file-text",
  tags: ["document", "html", "markdown", "converter"],
})
