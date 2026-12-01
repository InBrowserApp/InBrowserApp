import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "binary",
  tags: [
    "uuid",
    "validator",
    "identifier",
    "rfc4122",
    "rfc9562",
    "guid",
    "developer",
  ],
  relatedGroups: ["uuid"],
  relatedTools: ["uuid-decoder", "uuid-v4-generator"],
})
