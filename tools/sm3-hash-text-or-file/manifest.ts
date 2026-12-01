import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "crypto",
  icon: "lock",
  tags: ["hash", "sm3", "checksum", "security", "file", "text", "crypto"],
  relatedGroups: ["sm3-hash"],
  relatedTools: ["sha256-hash-text-or-file", "sha3-256-hash-text-or-file"],
})
