import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "games",
  secondaryCategories: ["device"],
  relatedGroups: ["input-device-tests"],
  relatedTools: ["mouse-tester", "reaction-time-test", "typing-speed-test"],
  icon: "mouse",
  tags: [
    "CPS test",
    "click speed test",
    "clicks per second",
    "click test",
    "mouse click speed",
    "tapping speed",
    "click counter",
  ],
})
