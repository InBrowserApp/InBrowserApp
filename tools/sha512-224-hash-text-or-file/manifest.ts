import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "crypto",
  icon: "lock",
  tags: [
    "hash",
    "sha512",
    "sha512-224",
    "checksum",
    "security",
    "file",
    "text",
    "crypto",
  ],
  relatedGroups: ["sha-2-hashes"],
  relatedTools: [
    "sha256-hash-text-or-file",
    "sha512-hash-text-or-file",
    "sha384-hash-text-or-file",
  ],
})
