import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  relatedGroups: ["filecoin-storage"],
  relatedTools: [
    "filecoin-storage-cost-calculator",
    "filecoin-piece-cid-calculator",
  ],
  category: "ipfs",
  icon: "file-text",
  tags: [
    "filecoin",
    "deal id",
    "storage deal",
    "status",
    "provider",
    "piece cid",
  ],
})
