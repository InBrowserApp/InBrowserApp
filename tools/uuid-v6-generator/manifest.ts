import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "lock",
  tags: [
    "uuid",
    "uuidv6",
    "id",
    "identifier",
    "unique",
    "sortable",
    "timestamp",
    "generator",
  ],
  relatedGroups: ["uuid"],
  relatedTools: ["uuid-v1-v6-converter", "uuid-v7-generator", "uuid-decoder"],
})
