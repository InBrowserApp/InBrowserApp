import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "crypto",
  icon: "lock",
  tags: [
    "hash",
    "blake2",
    "blake2b",
    "checksum",
    "security",
    "file",
    "text",
    "crypto",
  ],
  relatedGroups: ["blake-hashes"],
  relatedTools: ["blake3-hash-text-or-file", "blake2s-hash-text-or-file"],
})
