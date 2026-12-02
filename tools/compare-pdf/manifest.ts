import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  icon: "file-diff",
  tags: ["pdf", "compare", "diff", "changes", "revision", "side by side"],
  relatedGroups: ["pdf-comparison"],
  relatedTools: ["image-comparator", "text-diff", "pdf-viewer"],
})
