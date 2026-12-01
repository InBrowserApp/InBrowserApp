import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "crypto",
  icon: "lock",
  tags: [
    "hash",
    "adler32",
    "checksum",
    "integrity",
    "file",
    "text",
    "error-detection",
  ],
  relatedGroups: ["checksums"],
  relatedTools: ["crc-checksum-calculator", "xxhash-xxh32-hash-text-or-file"],
})
