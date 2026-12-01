import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "lock",
  tags: [
    "uuid",
    "uuid-v4",
    "guid",
    "id",
    "identifier",
    "unique",
    "random",
    "generator",
    "token",
  ],
  relatedGroups: ["uuid"],
  relatedTools: [
    "uuid-validator",
    "uuid-decoder",
    "uuid-v4-bulk-generator",
    "uuid-v7-generator",
  ],
})
