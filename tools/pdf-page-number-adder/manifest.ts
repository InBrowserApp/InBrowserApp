import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  icon: "file-text",
  tags: ["pdf", "page", "number", "pagination", "document", "offline"],
  relatedGroups: ["pdf-page-editing"],
  relatedTools: ["pdf-page-organizer", "pdf-merger", "pdf-splitter"],
})
