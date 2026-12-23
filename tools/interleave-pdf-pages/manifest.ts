import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  icon: "merge",
  tags: ["pdf", "merge", "document", "offline"],
  relatedGroups: ["pdf-page-editing"],
  relatedTools: ["pdf-page-organizer", "pdf-splitter", "pdf-merger"],
})
