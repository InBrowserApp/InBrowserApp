import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["http-inspection"],
  relatedTools: ["har-sanitizer", "http-status-code-lookup"],
  category: "network",
  icon: "network",
  tags: [
    "har",
    "http",
    "network",
    "waterfall",
    "debug",
    "request",
    "response",
    "performance",
  ],
})
