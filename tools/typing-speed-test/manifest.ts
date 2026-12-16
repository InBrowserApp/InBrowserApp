import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  secondaryCategories: ["device"],
  icon: "keyboard",
  relatedGroups: ["input-device-tests"],
  relatedTools: ["keyboard-tester", "reaction-time-test", "text-statistics"],
  tags: [
    "typing speed test",
    "typing practice",
    "WPM",
    "CPM",
    "words per minute",
    "typing accuracy",
    "touch typing",
    "keyboard",
  ],
})
