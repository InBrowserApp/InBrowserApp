import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "crypto",
  icon: "lock",
  tags: ["hash", "kdf", "pbkdf2", "password", "key", "crypto", "security"],
  relatedGroups: ["password-key-derivation"],
  relatedTools: ["scrypt-key-derivation"],
})
