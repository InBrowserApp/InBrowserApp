import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["filecoin-storage"],
  relatedTools: ["ipfs-car-builder", "filecoin-storage-cost-calculator"],
  category: "ipfs",
  icon: "hash",
  tags: [
    "filecoin",
    "commp",
    "piece cid",
    "car",
    "frc-0069",
    "padded piece size",
  ],
})
