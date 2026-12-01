import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "lock",
  tags: [
    "uuid",
    "uuid-v1",
    "id",
    "identifier",
    "unique",
    "time-based",
    "timestamp",
    "mac-address",
    "generator",
    "bulk",
  ],
  relatedGroups: ["uuid"],
  relatedTools: ["uuid-v6-generator", "uuid-v1-v6-converter", "uuid-decoder"],
})
