import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "pdf",
  icon: "message-square-x",
  tags: [
    "remove PDF annotations",
    "delete comments",
    "remove highlights",
    "stamps",
    "PDF markup",
    "drawings",
  ],
  relatedGroups: ["pdf-privacy"],
  relatedTools: [
    "pdf-comment-extractor",
    "pdf-metadata-remover",
    "pdf-redactor",
    "annotate-pdf",
  ],
})
