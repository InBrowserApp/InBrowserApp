import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "time",
  icon: "messages-square",
  relatedGroups: ["time-conversion"],
  relatedTools: [
    "unix-timestamp-converter",
    "meeting-time-planner",
    "time-zone-converter",
  ],
  tags: [
    "Discord timestamp generator",
    "Discord time format",
    "relative timestamp",
    "Unix seconds",
    "event countdown",
    "Discord markup",
    "time zones",
  ],
})
