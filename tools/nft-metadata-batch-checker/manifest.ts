import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["nft-metadata"],
  relatedTools: ["nft-metadata-viewer", "ipfs-downloader"],
  category: "ipfs",
  icon: "file-check",
  tags: [
    "nft",
    "metadata",
    "json",
    "validator",
    "ipfs",
    "tokenuri",
    "erc-721",
    "erc-1155",
  ],
})
