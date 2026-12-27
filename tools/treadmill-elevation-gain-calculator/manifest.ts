import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  secondaryCategories: ["games"],
  icon: "footprints",
  tags: [
    "treadmill",
    "incline",
    "elevation gain",
    "vertical ascent",
    "grade",
    "hill intervals",
    "12-3-30",
    "hiking",
  ],
  relatedTools: [
    "running-pace-calculator",
    "hiking-time-calculator",
    "steps-to-distance-calculator",
    "calories-burned-calculator",
  ],
})
