import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "car",
  tags: [
    "stopping distance",
    "braking distance",
    "reaction distance",
    "thinking distance",
    "stopping time",
    "vehicle speed",
    "deceleration",
    "mph",
    "km/h",
  ],
  relatedTools: [
    "acceleration-calculator",
    "speed-distance-time-calculator",
    "unit-converter",
  ],
})
