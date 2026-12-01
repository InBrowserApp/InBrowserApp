import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "crypto",
  icon: "lock",
  tags: [
    "hash",
    "murmurhash3",
    "murmur",
    "x86-32",
    "checksum",
    "performance",
    "file",
    "text",
    "fast",
  ],
  relatedGroups: ["murmurhash"],
  relatedTools: [
    "murmurhash3-x86-128-hash-text-or-file",
    "murmurhash3-x64-128-hash-text-or-file",
  ],
})
