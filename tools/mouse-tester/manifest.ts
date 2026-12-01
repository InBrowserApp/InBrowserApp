import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  relatedGroups: ["input-device-tests"],
  relatedTools: ["keyboard-tester", "gamepad-tester"],
  icon: "mouse",
  tags: [
    "mouse",
    "mouse buttons",
    "double click",
    "scroll wheel",
    "drag",
    "pointer",
    "trackpad",
    "hardware",
  ],
})
