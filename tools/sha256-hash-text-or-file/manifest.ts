import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "crypto",
  icon: "lock",
  tags: ["hash", "sha256", "checksum", "security", "file", "text", "crypto"],
  relatedGroups: ["sha-2-hashes"],
  relatedTools: [
    "sha512-hash-text-or-file",
    "sha384-hash-text-or-file",
    "sha224-hash-text-or-file",
  ],
})
