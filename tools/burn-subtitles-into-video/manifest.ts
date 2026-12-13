import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "video",
  icon: "captions",
  tags: [
    "video",
    "hardcode subtitles",
    "burn captions",
    "open captions",
    "srt",
    "vtt",
    "webvtt",
    "mp4",
    "webm",
  ],
  relatedGroups: ["video-subtitles", "video-editing"],
  relatedTools: [
    "mp4-subtitle-extractor",
    "video-subtitle-generator",
    "subtitle-converter",
    "subtitle-drift-fixer",
    "video-compressor",
  ],
})
