import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "time",
  relatedGroups: ["time-zones"],
  relatedTools: [
    "time-zone-converter",
    "meeting-time-planner",
    "online-clock",
    "current-network-time",
  ],
  icon: "globe",
  tags: [
    "world clock",
    "world time",
    "current time",
    "local time",
    "city clocks",
    "international clock",
    "time difference",
    "time zones",
    "UTC offset",
    "daylight saving time",
  ],
})
