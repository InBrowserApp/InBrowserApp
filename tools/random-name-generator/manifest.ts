import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "random",
  relatedGroups: ["identity-test-data"],
  relatedTools: [
    "random-name-picker",
    "random-team-generator",
    "test-email-address-generator",
    "random-phone-number-generator",
  ],
  icon: "contact-round",
  tags: ["random", "name", "first name", "last name", "surname", "generator"],
})
