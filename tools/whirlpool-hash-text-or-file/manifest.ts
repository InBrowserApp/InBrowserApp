import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "crypto",
  icon: "lock",
  tags: ["hash", "whirlpool", "checksum", "security", "file", "text", "crypto"],
  relatedGroups: ["whirlpool-hash"],
  relatedTools: ["sha512-hash-text-or-file", "sha3-512-hash-text-or-file"],
})
