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
  ],
  relatedGroups: ["basic-authentication"],
  relatedTools: ["basic-auth-decoder"],
})
