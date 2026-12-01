import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "lock",
  tags: [
    "ulid",
    "uuid",
    "id",
    "identifier",
    "unique",
    "sortable",
    "timestamp",
    "random",
    "generator",
  ],
  relatedGroups: ["unique-identifiers"],
  relatedTools: ["ksuid-generator", "uuid-v7-generator"],
})
