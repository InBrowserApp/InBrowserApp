import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["public-key-inspection"],
  relatedTools: ["certificate-public-key-parser", "csr-generator"],
  category: "network",
  icon: "link-2",
  tags: [
    "x509",
    "certificate",
    "chain",
    "tls",
    "ssl",
    "pem",
    "issuer",
    "signature",
    "validity",
  ],
})
