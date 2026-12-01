import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "random",
  relatedGroups: ["location-test-data"],
  relatedTools: ["dms-coordinate-converter", "random-postal-code-generator"],
  icon: "map",
  tags: ["random", "coordinate", "latitude", "longitude", "GPS", "generator"],
})
