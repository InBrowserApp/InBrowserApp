import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "file-text",
  tags: ["markdown", "html", "converter", "preview", "sanitize", "docs"],
  relatedGroups: ["markdown-publishing"],
  relatedTools: [
    "html-to-markdown-converter",
    "markdown-previewer",
    "html-viewer",
  ],
})
