import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  relatedGroups: ["input-device-tests"],
  relatedTools: ["keyboard-tester", "mouse-tester"],
  icon: "gamepad-2",
  tags: [
    "gamepad",
    "controller",
    "joystick",
    "stick drift",
    "hardware",
    "buttons",
    "triggers",
  ],
})
