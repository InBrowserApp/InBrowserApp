import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  icon: "highlighter",
  tags: ["pdf", "annotate", "markup", "highlight", "draw", "text", "offline"],
  relatedGroups: ["pdf-page-editing"],
  relatedTools: ["pdf-viewer", "sign-pdf", "pdf-ocr"],
})
