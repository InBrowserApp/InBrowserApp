import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "device",
  secondaryCategories: ["math"],
  relatedTools: ["mouse-tester", "refresh-rate-test"],
  icon: "mouse",
  tags: [
    "eDPI",
    "mouse DPI",
    "effective DPI",
    "mouse sensitivity",
    "in-game sensitivity",
    "DPI converter",
    "FPS",
  ],
})
