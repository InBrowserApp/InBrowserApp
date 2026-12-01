import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "crypto",
  icon: "lock",
  tags: [
    "hash",
    "keccak",
    "keccak-256",
    "checksum",
    "security",
    "file",
    "text",
    "crypto",
  ],
  relatedGroups: ["sha-3-hashes"],
  relatedTools: [
    "sha3-256-hash-text-or-file",
    "sha3-512-hash-text-or-file",
    "sha3-384-hash-text-or-file",
  ],
})
