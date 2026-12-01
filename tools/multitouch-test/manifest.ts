import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  relatedGroups: ["input-device-tests"],
  relatedTools: ["mouse-tester", "screen-size-ppi-calculator"],
  icon: "hand",
  tags: [
    "touchscreen test",
    "touch screen test",
    "multi touch test",
    "multitouch",
    "touch points",
    "touch panel",
  ],
})
