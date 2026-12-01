import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "crypto",
  icon: "lock",
  tags: ["hash", "argon2", "password", "kdf", "key", "crypto", "security"],
  relatedGroups: ["argon2-password-hashing"],
  relatedTools: ["argon2-hash-password-verifier", "password-strength-checker"],
})
