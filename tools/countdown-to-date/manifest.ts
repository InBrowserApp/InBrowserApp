import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "time",
  relatedGroups: ["timers", "time-calculations"],
  relatedTools: [
    "timer",
    "time-diff-calculator",
    "time-zone-converter",
    "online-clock",
  ],
  icon: "calendar-clock",
  tags: [
    "countdown to a date",
    "event countdown",
    "days until",
    "countdown clock",
    "deadline",
    "countdown link",
    "fullscreen countdown",
  ],
})
