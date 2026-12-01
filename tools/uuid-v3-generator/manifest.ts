import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "binary",
  tags: [
    "uuid",
    "v3",
    "md5",
    "namespace",
    "deterministic",
    "identifier",
    "generator",
  ],
  relatedGroups: ["uuid"],
  relatedTools: ["uuid-v5-generator", "uuid-validator"],
})
