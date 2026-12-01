import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "lock",
  tags: [
    "basic",
    "auth",
    "authorization",
    "header",
    "base64",
    "username",
    "password",
    "http",
    "network",
    "decode",
    "decoder",
  ],
  relatedGroups: ["basic-authentication"],
  relatedTools: ["basic-auth-generator"],
})
