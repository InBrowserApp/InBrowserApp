import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "video",
  secondaryCategories: ["text"],
  icon: "captions",
  tags: [
    "mp4",
    "mov",
    "m4v",
    "subtitles",
    "extract",
    "soft subtitles",
    "closed captions",
    "srt",
    "webvtt",
    "vtt",
    "tx3g",
    "mov_text",
  ],
  relatedGroups: ["video-subtitles", "video-track-extraction"],
  relatedTools: [
    "subtitle-converter",
    "video-subtitle-generator",
    "mkv-track-extractor",
    "burn-subtitles-into-video",
  ],
})
