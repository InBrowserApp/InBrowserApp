import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["ipfs-content"],
  relatedTools: ["ipfs-car-builder", "ipfs-downloader"],
  category: "ipfs",
  icon: "hash",
  tags: [
    "ipfs",
    "unixfs",
    "cid",
    "cidv0",
    "cidv1",
    "file",
    "folder",
    "kubo",
    "hash",
  ],
})
