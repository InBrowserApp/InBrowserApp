import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "crypto",
  icon: "lock",
  tags: ["hash", "kdf", "scrypt", "password", "key", "crypto", "security"],
  relatedGroups: ["password-key-derivation"],
  relatedTools: ["pbkdf2-key-derivation"],
})
