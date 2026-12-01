import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "network",
  icon: "clock3",
  relatedGroups: ["http-inspection"],
  relatedTools: ["har-analyzer", "http-status-code-lookup"],
  tags: [
    "http",
    "cache",
    "cache-control",
    "cdn",
    "freshness",
    "etag",
    "expires",
    "headers",
  ],
})
