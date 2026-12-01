import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "binary",
  tags: [
    "uuid",
    "base64",
    "hex",
    "decimal",
    "octal",
    "binary",
    "converter",
    "identifier",
  ],
  relatedGroups: ["uuid"],
  relatedTools: ["uuid-decoder", "uuid-validator", "uuid-v4-generator"],
})
