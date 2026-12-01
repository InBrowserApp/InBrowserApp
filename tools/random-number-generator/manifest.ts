import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "random",
  relatedGroups: ["random-test-data"],
  relatedTools: ["random-date-generator", "random-coordinate-generator"],
  icon: "binary",
  tags: ["random", "number", "generator", "dice", "lottery", "draw"],
})
