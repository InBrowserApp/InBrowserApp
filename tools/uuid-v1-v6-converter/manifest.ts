import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "lock",
  tags: [
    "uuid",
    "uuid v1",
    "uuid v6",
    "identifier",
    "converter",
    "time ordered",
    "developer tools",
  ],
  relatedGroups: ["uuid"],
  relatedTools: ["uuid-decoder", "uuid-v1-generator", "uuid-v6-generator"],
})
