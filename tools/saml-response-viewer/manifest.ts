import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "scan-text",
  tags: [
    "saml",
    "saml response",
    "saml decoder",
    "sso",
    "base64",
    "xml",
    "assertion",
    "issuer",
    "audience",
    "authentication",
  ],
  relatedTools: [
    "jwt-decoder-verifier",
    "base64-encoder-decoder",
    "xml-to-json-converter",
  ],
})
