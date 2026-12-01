import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["email-test-data"],
  relatedTools: ["test-email-address-generator"],
  icon: "file-text",
  tags: ["email", "validator", "format", "address"],
})
