import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "crypto",
  icon: "lock",
  tags: [
    "hash",
    "siphash",
    "siphash-128-2-4",
    "siphash-2-4",
    "checksum",
    "keyed",
    "file",
    "text",
    "fast",
    "hash-flooding",
  ],
  relatedGroups: ["siphash"],
  relatedTools: ["siphash-2-4-hash-text-or-file"],
})
