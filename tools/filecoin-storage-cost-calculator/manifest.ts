import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["filecoin-storage"],
  relatedTools: ["filecoin-piece-cid-calculator", "filecoin-deal-lookup"],
  category: "ipfs",
  icon: "database",
  tags: [
    "filecoin",
    "onchain cloud",
    "storage",
    "cost",
    "pricing",
    "pdp",
    "usdfc",
  ],
})
