import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  icon: "file-text",
  tags: [
    "DOCX to TXT",
    "Word to text",
    "plain text",
    "Word text extractor",
    "UTF-8",
    "DOCM",
    "DOTX",
    "DOTM",
  ],
  relatedGroups: ["word-document"],
  relatedTools: [
    "docx-to-markdown-converter",
    "microsoft-word-viewer",
    "word-comment-extractor",
    "text-statistics",
  ],
})
