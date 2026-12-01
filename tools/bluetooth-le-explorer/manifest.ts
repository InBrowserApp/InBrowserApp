import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "bluetooth",
  tags: [
    "bluetooth le",
    "ble",
    "gatt",
    "web bluetooth",
    "uuid",
    "characteristics",
    "notifications",
  ],
  relatedGroups: ["device-inspection"],
  relatedTools: ["usb-device-inspector", "hid-report-viewer"],
})
