import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "lock",
  tags: [
    "uuid",
    "max uuid",
    "identifier",
    "sentinel",
    "upper bound",
    "rfc 9562",
  ],
  relatedGroups: ["uuid"],
  relatedTools: ["uuid-nil-generator", "uuid-validator"],
})
