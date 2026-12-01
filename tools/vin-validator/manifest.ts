import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["vehicle-identifiers"],
  relatedTools: ["random-vin-generator"],
  icon: "car",
  tags: ["vin", "validator", "vehicle", "checksum"],
})
