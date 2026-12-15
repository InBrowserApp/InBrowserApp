import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "games",
  relatedGroups: ["input-device-tests"],
  relatedTools: ["mouse-tester", "keyboard-tester", "refresh-rate-test"],
  icon: "zap",
  tags: [
    "reaction time",
    "reaction speed",
    "reflex test",
    "response time",
    "visual reaction",
    "milliseconds",
  ],
})
