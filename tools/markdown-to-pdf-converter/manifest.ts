import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "file-text",
  tags: ["markdown", "md", "pdf", "document", "converter"],
  relatedGroups: ["markdown-publishing"],
  relatedTools: [
    "pdf-to-markdown-converter",
    "markdown-previewer",
    "markdown-html-to-epub-converter",
    "pdf-viewer",
  ],
})
