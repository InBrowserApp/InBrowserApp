import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "crypto",
  icon: "lock",
  tags: [
    "bcrypt",
    "password",
    "hash",
    "security",
    "authentication",
    "salt",
    "offline",
  ],
  relatedGroups: ["bcrypt-password-hashing"],
  relatedTools: ["bcrypt-hash-password-verifier", "password-strength-checker"],
})
