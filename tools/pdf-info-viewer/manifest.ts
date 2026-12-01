import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  icon: "file-text",
  tags: ["pdf", "metadata", "document", "viewer", "offline"],
  relatedGroups: ["pdf-inspection"],
  relatedTools: ["pdf-viewer"],
})
