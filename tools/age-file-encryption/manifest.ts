import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "lock",
  tags: [
    "age",
    "file",
    "encryption",
    "decryption",
    "passphrase",
    "X25519",
    "recipient",
    "scrypt",
    "offline",
  ],
  relatedTools: [
    "aes-encryptor",
    "aes-decryptor",
    "openpgp-signature-verifier",
  ],
})
