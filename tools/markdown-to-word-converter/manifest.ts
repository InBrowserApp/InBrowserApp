import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "file-pen-line",
  tags: [
    "markdown",
    "md",
    "word",
    "docx",
    "microsoft word",
    "editable",
    "converter",
  ],
  relatedGroups: ["word-document", "markdown-publishing"],
  relatedTools: [
    "docx-to-markdown-converter",
    "markdown-previewer",
    "microsoft-word-viewer",
  ],
})
