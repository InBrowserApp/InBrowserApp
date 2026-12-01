import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "random",
  relatedGroups: ["email-test-data"],
  relatedTools: ["email-validator", "random-name-generator"],
  icon: "mails",
  tags: [
    "random",
    "email",
    "email address",
    "test data",
    "sample",
    "generator",
  ],
})
