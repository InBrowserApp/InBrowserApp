import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "file-diff",
  tags: ["docx", "word", "document", "diff", "compare", "revision", "text"],
  relatedGroups: ["word-document", "text-comparison"],
  relatedTools: [
    "microsoft-word-viewer",
    "text-diff",
    "docx-to-markdown-converter",
  ],
})
