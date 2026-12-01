import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "usb",
  tags: [
    "webusb",
    "usb",
    "usb device",
    "vid",
    "pid",
    "descriptors",
    "interface",
    "endpoints",
  ],
  relatedGroups: ["device-inspection"],
  relatedTools: [
    "hid-report-viewer",
    "serial-terminal",
    "bluetooth-le-explorer",
  ],
})
