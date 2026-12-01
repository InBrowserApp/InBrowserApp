import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "random",
  relatedGroups: ["secure-credentials"],
  relatedTools: ["random-password-generator", "password-strength-checker"],
  icon: "lock",
  tags: [
    "bip39",
    "mnemonic",
    "seed phrase",
    "wallet",
    "entropy",
    "crypto",
    "generator",
    "validator",
  ],
})
