import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  icon: "file-pen-line",
  relatedGroups: ["word-document"],
  relatedTools: [
    "word-comment-extractor",
    "compare-word-documents",
    "word-document-cleaner",
    "csv-editor",
  ],
  tags: [
    "Word Track Changes",
    "DOCX revisions",
    "extract tracked changes",
    "export Word changes to Excel",
    "insertions",
    "deletions",
    "redlines",
    "CSV",
  ],
})
