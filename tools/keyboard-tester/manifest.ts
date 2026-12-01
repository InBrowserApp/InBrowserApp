import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  relatedGroups: ["input-device-tests"],
  relatedTools: ["mouse-tester", "gamepad-tester"],
  icon: "keyboard",
  tags: [
    "keyboard",
    "hardware",
    "diagnostics",
    "shortcut",
    "rollover",
    "ghosting",
  ],
})
