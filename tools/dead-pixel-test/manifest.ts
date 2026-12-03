import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "device",
  relatedGroups: ["display-tests"],
  icon: "monitor",
  tags: ["screen", "monitor", "display", "dead pixel", "stuck pixel", "test"],
})
