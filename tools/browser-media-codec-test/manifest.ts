import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "video",
  secondaryCategories: ["audio"],
  icon: "film",
  tags: [
    "browser codec test",
    "media codec support",
    "video playback",
    "audio playback",
    "recording format",
    "MediaRecorder",
    "canPlayType",
    "MIME type",
    "H.264",
    "HEVC",
    "AV1",
    "VP9",
    "Opus",
  ],
  relatedGroups: ["media-inspection"],
  relatedTools: ["media-info-viewer", "audio-recorder", "screen-recorder"],
})
