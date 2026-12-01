import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["public-key-inspection"],
  relatedTools: ["csr-generator"],
  category: "network",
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
