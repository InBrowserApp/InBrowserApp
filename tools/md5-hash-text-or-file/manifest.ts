import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "crypto",
  icon: "lock",
  tags: ["hash", "md5", "checksum", "security", "file", "text", "crypto"],
  relatedGroups: ["legacy-hashes"],
  relatedTools: ["md4-hash-text-or-file", "sha1-hash-text-or-file"],
})
