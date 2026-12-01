import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  relatedGroups: ["display-tests"],
  relatedTools: ["dead-pixel-test", "monitor-gradient-test"],
  icon: "activity",
  tags: ["screen", "monitor", "display", "refresh rate", "hz", "test"],
})
