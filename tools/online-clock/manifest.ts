import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "time",
  relatedGroups: ["timers"],
  relatedTools: ["timer", "stopwatch", "time-zone-converter"],
  icon: "clock3",
  tags: [
    "digital clock",
    "online clock",
    "fullscreen clock",
    "local time",
    "current time",
    "24 hour clock",
    "desk clock",
    "seconds",
  ],
})
