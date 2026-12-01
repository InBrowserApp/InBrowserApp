import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "lock",
  tags: [
    "nanoid",
    "id",
    "identifier",
    "unique",
    "random",
    "generator",
    "token",
    "url",
  ],
  relatedGroups: ["unique-identifiers"],
  relatedTools: ["cuid2-generator", "uuid-v4-generator"],
})
