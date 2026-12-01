import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "crypto",
  icon: "lock",
  tags: [
    "hash",
    "cityhash",
    "cityhash64",
    "checksum",
    "performance",
    "file",
    "text",
    "fast",
  ],
  relatedGroups: ["fast-noncryptographic-hashes"],
  relatedTools: [
    "xxhash-xxh3-64-hash-text-or-file",
    "murmurhash3-x64-128-hash-text-or-file",
  ],
})
