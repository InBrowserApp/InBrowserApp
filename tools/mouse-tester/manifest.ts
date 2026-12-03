import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "device",
  relatedGroups: ["input-device-tests"],
  relatedTools: ["keyboard-tester"],
  icon: "mouse",
  tags: [
    "mouse",
    "mouse buttons",
    "double click",
    "scroll wheel",
    "drag",
    "pointer",
    "trackpad",
    "mouse polling rate",
    "mouse report rate",
    "hardware",
  ],
})
