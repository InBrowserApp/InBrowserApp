import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  icon: "file-diff",
  tags: ["pdf", "compare", "diff", "changes", "revision", "side by side"],
  relatedTools: ["image-comparator", "text-diff", "pdf-viewer"],
})
