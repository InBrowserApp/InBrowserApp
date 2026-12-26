import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "video",
  icon: "hard-drive",
  relatedTools: [
    "video-bitrate-calculator",
    "media-info-viewer",
    "time-lapse-calculator",
  ],
  tags: [
    "CCTV",
    "NVR",
    "DVR",
    "surveillance",
    "IP camera",
    "hard drive",
    "retention",
    "recording storage",
    "security camera",
    "bitrate",
  ],
})
