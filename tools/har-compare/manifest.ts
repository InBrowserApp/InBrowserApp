import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "network",
  icon: "file-diff",
  relatedGroups: ["http-inspection"],
  relatedTools: ["har-analyzer", "har-sanitizer"],
  tags: ["har", "compare", "diff", "network", "requests", "performance"],
})
