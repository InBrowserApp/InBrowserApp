import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["ipfs-content"],
  relatedTools: ["ipfs-car-builder", "ipfs-downloader"],
  category: "ipfs",
  icon: "archive",
  tags: ["ipfs", "filecoin", "car", "unixfs", "archive", "extract", "zip"],
})
