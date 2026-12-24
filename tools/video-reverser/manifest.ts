import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "video",
  icon: "rewind",
  relatedGroups: ["video-editing"],
  relatedTools: [
    "video-trimmer",
    "video-speed-changer",
    "video-merger",
    "audio-reverser",
  ],
  tags: [
    "reverse video",
    "video reverser",
    "play video backwards",
    "rewind effect",
    "reverse MP4",
    "reverse clip",
    "reverse audio",
  ],
})
