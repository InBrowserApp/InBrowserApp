import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  relatedGroups: ["device-diagnostics"],
  relatedTools: ["keyboard-tester", "webcam-test"],
  icon: "wrench",
  tags: ["device", "browser", "hardware", "screen", "system", "diagnostics"],
})
