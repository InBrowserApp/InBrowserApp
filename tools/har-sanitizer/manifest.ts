import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["http-inspection"],
  relatedTools: ["har-analyzer"],
  category: "network",
  icon: "lock",
  tags: ["har", "http", "network", "sanitize", "redact", "privacy", "cookies"],
})
