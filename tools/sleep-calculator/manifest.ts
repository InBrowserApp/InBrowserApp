import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "time",
  relatedGroups: ["time-calculations"],
  relatedTools: [
    "online-alarm-clock",
    "duration-calculator",
    "white-noise-generator",
  ],
  icon: "moon",
  tags: [
    "sleep calculator",
    "bedtime",
    "wake-up time",
    "sleep duration",
    "time in bed",
    "fall asleep",
    "nap",
  ],
})
