import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["filecoin-storage"],
  relatedTools: ["filecoin-deal-lookup"],
  category: "ipfs",
  icon: "arrow-left-right",
  tags: [
    "filecoin",
    "fevm",
    "f410",
    "t410",
    "0x",
    "ethereum",
    "delegated address",
    "checksum",
  ],
})
