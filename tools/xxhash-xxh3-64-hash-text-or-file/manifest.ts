import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "crypto",
  icon: "lock",
  tags: [
    "hash",
    "xxhash",
    "xxh3",
    "xxh3-64",
    "checksum",
    "performance",
    "file",
    "text",
    "fast",
  ],
  relatedGroups: ["xxhash"],
  relatedTools: [
    "xxhash-xxh3-128-hash-text-or-file",
    "xxhash-xxh64-hash-text-or-file",
    "xxhash-xxh32-hash-text-or-file",
  ],
})
