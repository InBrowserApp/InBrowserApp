import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["public-key-inspection"],
  relatedTools: ["ssh-key-generator"],
  category: "network",
  secondaryCategories: ["crypto"],
  icon: "lock",
  tags: [
    "pgp",
    "openpgp",
    "gpg",
    "key",
    "keypair",
    "generator",
    "security",
    "crypto",
    "encryption",
    "signing",
    "offline",
  ],
})
