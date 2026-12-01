import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "lock",
  tags: [
    "uuid",
    "nil",
    "null",
    "identifier",
    "placeholder",
    "generator",
    "rfc",
  ],
  relatedGroups: ["uuid"],
  relatedTools: ["uuid-max-generator", "uuid-validator"],
})
