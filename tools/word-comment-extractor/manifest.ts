import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  icon: "messages-square",
  relatedGroups: ["word-document"],
  relatedTools: [
    "word-document-cleaner",
    "compare-word-documents",
    "pdf-comment-extractor",
    "csv-editor",
  ],
  tags: [
    "Word comments",
    "DOCX",
    "extract comments",
    "export Word comments to Excel",
    "review",
    "annotations",
    "CSV",
  ],
})
