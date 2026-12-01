import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "crypto",
  icon: "lock",
  tags: [
    "hash",
    "highwayhash",
    "keyed",
    "checksum",
    "integrity",
    "file",
    "text",
    "fast",
  ],
  relatedGroups: ["keyed-hashes"],
  relatedTools: ["siphash-2-4-hash-text-or-file", "hmac-generator"],
})
