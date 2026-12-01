import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "random",
  relatedGroups: ["identity-test-data"],
  relatedTools: ["random-name-generator", "test-email-address-generator"],
  icon: "phone",
  tags: [
    "random",
    "phone number",
    "telephone",
    "E.164",
    "test data",
    "generator",
  ],
})
