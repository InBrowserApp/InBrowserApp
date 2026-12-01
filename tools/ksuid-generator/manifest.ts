import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "lock",
  tags: [
    "ksuid",
    "id",
    "identifier",
    "unique",
    "sortable",
    "timestamp",
    "random",
    "generator",
    "uuid",
    "ulid",
  ],
  relatedGroups: ["unique-identifiers"],
  relatedTools: ["ulid-generator", "uuid-v7-generator", "cuid2-generator"],
})
