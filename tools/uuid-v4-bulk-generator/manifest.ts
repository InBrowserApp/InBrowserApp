import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "lock",
  tags: [
    "uuid",
    "uuid-v4",
    "id",
    "identifier",
    "unique",
    "random",
    "generator",
    "bulk",
    "token",
  ],
  relatedGroups: ["uuid"],
  relatedTools: ["uuid-v4-generator", "uuid-validator"],
})
