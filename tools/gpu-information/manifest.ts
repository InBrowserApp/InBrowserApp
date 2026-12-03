import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "device",
  icon: "cpu",
  tags: ["gpu", "graphics", "webgl", "hardware", "device", "diagnostics"],
  relatedGroups: ["device-diagnostics"],
  relatedTools: ["device-information", "refresh-rate-test"],
})
