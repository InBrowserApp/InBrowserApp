import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["ipfs-content"],
  relatedTools: ["ipfs-car-extractor", "filecoin-piece-cid-calculator"],
  category: "ipfs",
  icon: "archive",
  tags: ["ipfs", "filecoin", "car", "unixfs", "archive", "package", "cid"],
})
