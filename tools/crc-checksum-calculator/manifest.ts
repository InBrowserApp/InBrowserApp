import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "crypto",
  icon: "lock",
  tags: [
    "hash",
    "crc",
    "checksum",
    "integrity",
    "file",
    "text",
    "error-detection",
  ],
  relatedGroups: ["checksums"],
  relatedTools: ["adler32-hash-text-or-file", "xxhash-xxh32-hash-text-or-file"],
})
