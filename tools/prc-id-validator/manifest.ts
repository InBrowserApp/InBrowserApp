import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["identity-test-data"],
  relatedTools: ["random-name-generator"],
  icon: "file-text",
  tags: ["resident-id", "validator", "china", "prc", "identity", "checksum"],
})
