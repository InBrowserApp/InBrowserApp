import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "file-pen-line",
  tags: ["word", "docx", "template", "csv", "batch", "mail merge", "documents"],
  relatedGroups: ["word-document"],
  relatedTools: [
    "microsoft-word-viewer",
    "compare-word-documents",
    "csv-to-xlsx-converter",
  ],
})
