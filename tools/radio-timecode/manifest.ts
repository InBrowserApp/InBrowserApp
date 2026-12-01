import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "time",
  relatedGroups: ["clock-synchronization"],
  relatedTools: ["current-network-time", "time-zone-converter"],
  icon: "clock3",
  tags: [
    "time",
    "clock",
    "radio",
    "timecode",
    "sync",
    "jjy",
    "bpc",
    "dcf77",
    "msf",
    "wwvb",
    "signal",
    "offline",
  ],
})
