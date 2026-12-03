import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["public-key-inspection"],
  relatedTools: ["ssh-key-generator"],
  category: "network",
  secondaryCategories: ["crypto"],
  icon: "lock",
  tags: [
    "ssh",
    "public-key",
    "fingerprint",
    "sha256",
    "md5",
    "authorized-keys",
    "openssh",
    "security",
    "network",
  ],
})
