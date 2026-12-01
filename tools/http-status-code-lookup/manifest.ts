import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["http-inspection"],
  relatedTools: ["har-analyzer", "mime-type-lookup"],
  category: "network",
  icon: "network",
  tags: ["http", "status", "code", "network", "reference"],
})
