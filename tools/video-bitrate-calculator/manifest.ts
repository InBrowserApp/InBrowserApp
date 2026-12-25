import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "video",
  relatedGroups: ["video-editing"],
  relatedTools: [
    "video-compressor",
    "media-info-viewer",
    "download-time-calculator",
  ],
  icon: "film",
  tags: [
    "bitrate",
    "video file size",
    "bit rate",
    "kbps",
    "Mbps",
    "target size",
    "recording storage",
    "encoding",
  ],
})
