import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "crypto",
  icon: "file-check",
  tags: [
    "checksum",
    "file",
    "verification",
    "integrity",
    "hash",
    "sha256",
    "sha256sums",
    "verify folder",
    "checksum list",
    "sha512",
    "md5",
  ],
  relatedGroups: ["sha-2-hashes"],
  relatedTools: [
    "sha256-hash-text-or-file",
    "sha512-hash-text-or-file",
    "md5-hash-text-or-file",
  ],
})
