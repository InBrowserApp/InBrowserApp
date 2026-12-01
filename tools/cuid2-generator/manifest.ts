import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "lock",
  tags: [
    "cuid2",
    "id",
    "identifier",
    "unique",
    "random",
    "generator",
    "token",
    "slug",
    "security",
  ],
  relatedGroups: ["unique-identifiers"],
  relatedTools: ["nanoid-generator", "ulid-generator", "uuid-v4-generator"],
})
