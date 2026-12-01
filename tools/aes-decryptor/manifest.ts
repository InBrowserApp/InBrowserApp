import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "lock",
  tags: [
    "aes",
    "decrypt",
    "decryption",
    "crypto",
    "cipher",
    "password",
    "pbkdf2",
    "gcm",
    "file",
    "offline",
  ],
  relatedGroups: ["aes-encryption"],
  relatedTools: ["aes-encryptor"],
})
