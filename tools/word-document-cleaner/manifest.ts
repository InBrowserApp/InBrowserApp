import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "file-check",
  tags: [
    "word",
    "docx",
    "remove metadata from word",
    "remove tracked changes word",
    "comments",
    "author",
    "document inspector",
    "privacy",
  ],
  relatedGroups: ["word-document"],
  relatedTools: [
    "microsoft-word-viewer",
    "compare-word-documents",
    "image-metadata-cleaner",
  ],
})
