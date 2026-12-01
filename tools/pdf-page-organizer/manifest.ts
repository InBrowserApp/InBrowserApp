import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  icon: "file-text",
  tags: ["pdf", "organize", "reorder", "rotate", "delete", "offline"],
  relatedGroups: ["pdf-page-editing"],
})
