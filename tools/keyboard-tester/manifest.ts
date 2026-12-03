import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "device",
  relatedGroups: ["input-device-tests"],
  relatedTools: ["mouse-tester"],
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
