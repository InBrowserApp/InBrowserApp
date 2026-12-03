import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "device",
  relatedGroups: ["input-device-tests"],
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
