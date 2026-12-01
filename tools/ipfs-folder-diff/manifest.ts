import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["ipfs-content"],
  relatedTools: ["ipfs-cid-calculator", "ipfs-car-builder"],
  category: "ipfs",
  icon: "arrow-left-right",
  tags: ["ipfs", "unixfs", "folder", "directory", "compare", "diff", "cid"],
})
