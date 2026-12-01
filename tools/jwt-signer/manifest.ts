import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "lock",
  tags: [
    "jwt",
    "json web token",
    "jws",
    "token",
    "sign",
    "signature",
    "hmac",
    "rsa",
    "ecdsa",
    "security",
    "auth",
    "web",
  ],
  relatedGroups: ["jwt"],
  relatedTools: ["jwt-decoder-verifier"],
})
