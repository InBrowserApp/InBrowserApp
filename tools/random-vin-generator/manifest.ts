import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "random",
  relatedGroups: ["vehicle-identifiers"],
  relatedTools: ["vin-validator"],
  icon: "car",
  tags: [
    "random",
    "vin",
    "vehicle identification number",
    "generator",
    "checksum",
  ],
})
