import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["text-comparison"],
  relatedTools: ["text-diff", "text-line-sorter"],
  icon: "file-text",
  tags: ["list", "compare", "diff", "dedupe", "text"],
})
