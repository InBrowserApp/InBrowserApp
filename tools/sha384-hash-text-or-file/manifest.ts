import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "crypto",
  icon: "lock",
  tags: ["hash", "sha384", "checksum", "security", "file", "text", "crypto"],
  relatedGroups: ["sha-2-hashes", "subresource-integrity"],
  relatedTools: [
    "sha256-hash-text-or-file",
    "sha512-hash-text-or-file",
    "sha224-hash-text-or-file",
  ],
})
