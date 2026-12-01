import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["text-comparison"],
  relatedTools: ["list-comparer", "text-line-sorter"],
  icon: "file-text",
  tags: ["text", "diff", "compare", "document", "code", "review"],
})
