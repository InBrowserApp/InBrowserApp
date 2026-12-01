import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "lock",
  tags: [
    "uuid",
    "uuid-v5",
    "identifier",
    "deterministic",
    "namespace",
    "sha1",
    "generator",
  ],
  relatedGroups: ["uuid"],
  relatedTools: ["uuid-v3-generator", "uuid-validator"],
})
