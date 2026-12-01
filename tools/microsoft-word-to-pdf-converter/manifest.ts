import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "file-text",
  tags: [
    "doc",
    "docx",
    "docm",
    "dotx",
    "dotm",
    "word",
    "microsoft word",
    "pdf",
    "document",
    "converter",
  ],
  relatedGroups: ["word-document"],
  relatedTools: [
    "microsoft-word-viewer",
    "docx-to-markdown-converter",
    "docx-to-epub-converter",
  ],
})
