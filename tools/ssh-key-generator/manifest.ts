import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["public-key-inspection"],
  relatedTools: ["ssh-public-key-fingerprint"],
  category: "network",
  secondaryCategories: ["crypto"],
  icon: "lock",
  tags: [
    "ssh",
    "key-generator",
    "openssh",
    "ed25519",
    "rsa",
    "public-key",
    "private-key",
    "fingerprint",
    "security",
    "offline",
  ],
})
