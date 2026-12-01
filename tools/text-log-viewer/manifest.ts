import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  icon: "file-text",
  tags: ["text", "txt", "log", "encoding", "search", "viewer"],
  relatedGroups: ["text-log-inspection"],
  relatedTools: ["text-statistics", "text-diff"],
})
