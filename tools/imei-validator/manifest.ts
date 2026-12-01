import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["device-identifiers"],
  relatedTools: ["device-information"],
  icon: "binary",
  tags: ["imei", "validator", "mobile", "device", "checksum"],
})
