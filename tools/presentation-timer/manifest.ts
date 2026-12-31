import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "time",
  icon: "presentation",
  tags: [
    "presentation timer",
    "speaker timer",
    "speech timer",
    "stage timer",
    "talk timer",
    "fullscreen countdown",
    "overtime",
    "wrap up warning",
  ],
  relatedGroups: ["timers"],
  relatedTools: ["online-teleprompter", "timer", "stopwatch", "interval-timer"],
})
