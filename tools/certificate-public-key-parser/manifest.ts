import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["public-key-inspection"],
  category: "network",
  secondaryCategories: ["crypto"],
  icon: "lock",
  tags: [
    "x509",
    "certificate",
    "public-key",
    "pem",
    "der",
    "tls",
    "fingerprint",
    "security",
  ],
})
