import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  relatedGroups: ["archive-files"],
  relatedTools: ["text-diff", "ipfs-folder-diff"],
  icon: "arrow-left-right",
  tags: ["folder", "directory", "compare", "diff", "backup", "files", "csv"],
})
