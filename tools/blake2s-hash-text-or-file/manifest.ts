import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "crypto",
  icon: "lock",
  tags: [
    "hash",
    "blake2",
    "blake2s",
    "checksum",
    "security",
    "file",
    "text",
    "crypto",
  ],
  relatedGroups: ["blake-hashes"],
  relatedTools: ["blake3-hash-text-or-file", "blake2b-hash-text-or-file"],
})
