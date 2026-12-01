import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  relatedGroups: ["display-tests"],
  relatedTools: ["monitor-gradient-test", "refresh-rate-test"],
  icon: "monitor",
  tags: ["screen", "monitor", "display", "dead pixel", "stuck pixel", "test"],
})
