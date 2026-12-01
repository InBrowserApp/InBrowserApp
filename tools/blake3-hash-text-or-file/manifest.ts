import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "crypto",
  icon: "lock",
  tags: ["hash", "blake3", "checksum", "security", "file", "text", "crypto"],
  relatedGroups: ["blake-hashes"],
  relatedTools: ["blake2b-hash-text-or-file", "blake2s-hash-text-or-file"],
})
