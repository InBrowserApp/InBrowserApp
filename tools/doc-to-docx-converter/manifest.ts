import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "file-pen-line",
  tags: ["word", "doc", "docx", "legacy", "office", "converter"],
  relatedGroups: ["word-document"],
  relatedTools: ["microsoft-word-viewer", "microsoft-word-to-pdf-converter"],
})
