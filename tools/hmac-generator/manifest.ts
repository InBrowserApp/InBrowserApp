import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "crypto",
  icon: "lock",
  tags: [
    "hash",
    "hmac",
    "security",
    "crypto",
    "signature",
    "mac",
    "authentication",
  ],
  relatedGroups: ["message-authentication"],
  relatedTools: ["sha256-hash-text-or-file", "jwt-signer"],
})
