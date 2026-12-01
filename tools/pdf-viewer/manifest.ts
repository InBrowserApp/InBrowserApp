import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  icon: "file-text",
  tags: ["pdf", "viewer", "reader", "document", "search", "offline"],
  relatedGroups: ["pdf-inspection"],
  relatedTools: ["pdf-info-viewer"],
})
