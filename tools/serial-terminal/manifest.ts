import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "terminal",
  tags: [
    "web serial",
    "serial monitor",
    "uart",
    "com port",
    "arduino",
    "esp32",
    "hex",
  ],
  relatedGroups: ["device-inspection"],
  relatedTools: ["usb-device-inspector", "hid-report-viewer"],
})
