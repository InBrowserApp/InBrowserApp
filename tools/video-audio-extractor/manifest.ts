import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "video",
  secondaryCategories: ["audio"],
  icon: "film",
  tags: [
    "video",
    "audio",
    "extract",
    "sound",
    "track",
    "mp4",
    "webm",
    "aac",
    "m4a",
    "opus",
    "vorbis",
    "remux",
  ],
  relatedGroups: ["video-track-extraction"],
  relatedTools: ["video-frame-extractor", "audio-trimmer-merger"],
})
