import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "crypto",
  icon: "lock",
  tags: ["hash", "ripemd160", "checksum", "security", "file", "text", "crypto"],
  relatedGroups: ["ripemd-hashes"],
  relatedTools: [
    "ripemd128-hash-text-or-file",
    "ripemd256-hash-text-or-file",
    "ripemd320-hash-text-or-file",
  ],
})
