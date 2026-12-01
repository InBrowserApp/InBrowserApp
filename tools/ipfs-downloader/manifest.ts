import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["ipfs-content"],
  relatedTools: ["ipfs-car-extractor", "ipfs-cid-calculator"],
  category: "ipfs",
  icon: "download",
  tags: ["ipfs", "cid", "download", "folder", "zip", "gateway", "unixfs"],
})
