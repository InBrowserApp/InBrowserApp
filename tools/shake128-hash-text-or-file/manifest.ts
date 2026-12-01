import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "crypto",
  icon: "lock",
  tags: [
    "hash",
    "shake",
    "shake128",
    "xof",
    "fips-202",
    "crypto",
    "file",
    "text",
  ],
  relatedGroups: ["sha-3-hashes"],
  relatedTools: [
    "sha3-256-hash-text-or-file",
    "sha3-512-hash-text-or-file",
    "sha3-384-hash-text-or-file",
  ],
})
