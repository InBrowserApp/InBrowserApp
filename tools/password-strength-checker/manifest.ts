import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["secure-credentials"],
  relatedTools: ["random-password-generator", "bip39-mnemonic-generator"],
  icon: "lock",
  tags: ["password", "security", "strength", "validator"],
})
