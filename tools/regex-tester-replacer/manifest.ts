import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["text-cleanup"],
  relatedTools: ["text-diff", "text-line-sorter"],
  icon: "search",
  tags: ["regex", "text", "replace", "match", "pattern"],
})
