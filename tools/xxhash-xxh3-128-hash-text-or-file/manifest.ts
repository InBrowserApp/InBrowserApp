import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "crypto",
  icon: "lock",
  tags: [
    "hash",
    "xxhash",
    "xxh3",
    "xxh3-128",
    "checksum",
    "performance",
    "file",
    "text",
    "fast",
    "seed",
  ],
  relatedGroups: ["xxhash"],
  relatedTools: [
    "xxhash-xxh3-64-hash-text-or-file",
    "xxhash-xxh64-hash-text-or-file",
    "xxhash-xxh32-hash-text-or-file",
  ],
})
