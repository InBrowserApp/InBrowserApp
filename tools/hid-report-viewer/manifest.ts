import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "binary",
  tags: [
    "webhid",
    "hid",
    "device",
    "input report",
    "report id",
    "hex",
    "usage page",
  ],
  relatedGroups: ["device-inspection"],
  relatedTools: ["usb-device-inspector", "bluetooth-le-explorer"],
})
