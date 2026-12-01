import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["text-cleanup"],
  relatedTools: ["list-comparer", "text-diff"],
  icon: "text",
  tags: ["text", "lines", "sort", "alphabetical", "deduplicate", "list"],
})
