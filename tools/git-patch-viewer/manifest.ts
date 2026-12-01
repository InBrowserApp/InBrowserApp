import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "file-diff",
  tags: ["git", "patch", "diff", "unified", "code", "review", "changes"],
  relatedGroups: ["text-comparison"],
  relatedTools: ["text-diff", "openapi-diff"],
})
