import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "binary",
  tags: [
    "uuid",
    "decoder",
    "identifier",
    "guid",
    "version",
    "variant",
    "timestamp",
  ],
  relatedGroups: ["uuid"],
  relatedTools: ["uuid-validator", "uuid-v1-v6-converter"],
})
