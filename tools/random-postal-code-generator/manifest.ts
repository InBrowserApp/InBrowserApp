import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "random",
  relatedGroups: ["location-test-data"],
  relatedTools: ["random-coordinate-generator", "random-name-generator"],
  icon: "mail",
  tags: ["random", "postal code", "ZIP code", "ZIP+4", "postcode", "generator"],
})
