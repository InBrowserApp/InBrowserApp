import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "device",
  relatedGroups: ["device-diagnostics"],
  relatedTools: [
    "gpu-information",
    "refresh-rate-test",
    "keyboard-tester",
    "webcam-test",
  ],
  icon: "wrench",
  tags: ["device", "browser", "hardware", "screen", "system", "diagnostics"],
})
