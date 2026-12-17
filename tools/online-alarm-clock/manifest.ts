import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "time",
  relatedGroups: ["timers"],
  relatedTools: [
    "online-clock",
    "timer",
    "interval-timer",
    "time-zone-converter",
  ],
  icon: "calendar-clock",
  tags: [
    "online alarm clock",
    "set alarm",
    "browser alarm",
    "alarm with sound",
    "snooze",
    "local time",
    "reminder",
    "web alarm",
  ],
})
