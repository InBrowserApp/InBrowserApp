import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "ebook",
  icon: "book-open",
  tags: [
    "docx",
    "microsoft word",
    "word",
    "epub",
    "ebook",
    "reflowable",
    "converter",
  ],
  relatedGroups: ["word-document"],
  relatedTools: [
    "microsoft-word-viewer",
    "microsoft-word-to-pdf-converter",
    "docx-to-markdown-converter",
  ],
})
