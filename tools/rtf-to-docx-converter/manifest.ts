import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "file-pen-line",
  tags: ["rtf", "rich-text", "docx", "word", "document", "converter"],
  relatedGroups: ["rtf", "word-document"],
  relatedTools: ["rtf-viewer", "microsoft-word-viewer", "rtf-to-pdf-converter"],
})
