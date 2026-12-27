import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  secondaryCategories: ["games"],
  icon: "backpack",
  relatedTools: [
    "hiking-time-calculator",
    "unit-converter",
    "gpx-viewer",
    "sunrise-sunset-calculator",
  ],
  tags: [
    "backpacking weight calculator",
    "pack weight",
    "base weight",
    "backpack weight",
    "gear list",
    "ultralight backpacking",
    "hiking checklist",
    "camping",
    "worn weight",
  ],
})
