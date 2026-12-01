import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "crypto",
  icon: "lock",
  tags: [
    "sri",
    "hash",
    "integrity",
    "security",
    "web",
    "subresource",
    "sha256",
    "sha384",
    "sha512",
  ],
  relatedGroups: ["subresource-integrity"],
  relatedTools: ["sha256-hash-text-or-file", "sha384-hash-text-or-file"],
})
