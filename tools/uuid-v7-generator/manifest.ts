import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "lock",
  tags: [
    "uuid",
    "uuid-v7",
    "id",
    "identifier",
    "unique",
    "sortable",
    "timestamp",
    "random",
    "generator",
    "database",
  ],
  relatedGroups: ["uuid"],
  relatedTools: ["uuid-decoder", "ulid-generator", "uuid-v4-generator"],
})
