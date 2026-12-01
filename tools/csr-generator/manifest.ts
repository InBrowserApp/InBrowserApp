import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["public-key-inspection"],
  relatedTools: ["certificate-public-key-parser"],
  category: "network",
  icon: "lock",
  tags: [
    "csr",
    "pkcs10",
    "x509",
    "certificate",
    "tls",
    "key",
    "rsa",
    "ecdsa",
    "san",
    "subject",
    "security",
    "offline",
  ],
})
