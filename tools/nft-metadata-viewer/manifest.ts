import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["nft-metadata"],
  relatedTools: ["nft-metadata-batch-checker", "ipfs-downloader"],
  category: "ipfs",
  icon: "file-image",
  tags: [
    "nft",
    "ethereum",
    "metadata",
    "tokenuri",
    "erc-721",
    "erc-1155",
    "ipfs",
    "json",
  ],
})
