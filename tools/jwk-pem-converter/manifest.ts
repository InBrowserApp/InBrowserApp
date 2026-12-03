import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  secondaryCategories: ["crypto"],
  icon: "lock",
  tags: [
    "jwk",
    "pem",
    "key",
    "rsa",
    "ec",
    "okp",
    "ed25519",
    "x25519",
    "crypto",
    "convert",
    "security",
  ],
  relatedGroups: ["key-formats"],
  relatedTools: ["jwt-signer", "jwt-decoder-verifier"],
})
