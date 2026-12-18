import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "random",
  icon: "at-sign",
  relatedGroups: ["identity-test-data"],
  relatedTools: [
    "random-name-generator",
    "fancy-text-generator",
    "random-password-generator",
  ],
  tags: [
    "username generator",
    "random usernames",
    "social media handle",
    "nickname",
    "gamertag",
    "gaming names",
    "usernames with keywords",
  ],
})
