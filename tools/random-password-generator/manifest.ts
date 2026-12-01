import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "random",
  relatedGroups: ["secure-credentials"],
  relatedTools: ["password-strength-checker", "bip39-mnemonic-generator"],
  icon: "lock",
  tags: [
    "random",
    "password",
    "passphrase",
    "pin",
    "security",
    "generator",
    "bip39",
  ],
})
