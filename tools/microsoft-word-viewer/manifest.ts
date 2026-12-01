import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "file-text",
  tags: [
    "doc",
    "docx",
    "docm",
    "dotx",
    "dotm",
    "word",
    "microsoft word",
    "template",
    "viewer",
    "reader",
    "document",
    "search",
    "offline",
  ],
  relatedGroups: ["word-document"],
  relatedTools: [
    "microsoft-word-to-pdf-converter",
    "docx-to-markdown-converter",
    "docx-to-epub-converter",
  ],
})
