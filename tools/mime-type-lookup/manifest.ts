import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["http-inspection", "file-inspection"],
  relatedTools: ["http-status-code-lookup", "file-type-detector"],
  category: "network",
  icon: "network",
  tags: ["mime", "mime-type", "content-type", "file-extension", "reference"],
})
