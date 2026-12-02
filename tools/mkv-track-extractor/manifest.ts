import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "video",
  icon: "audio-lines",
  tags: [
    "mkv",
    "matroska",
    "extract",
    "audio",
    "subtitles",
    "soundtrack",
    "srt",
    "ass",
    "webvtt",
  ],
  relatedGroups: ["video-track-extraction"],
  relatedTools: [
    "mkv-to-mp4-converter",
    "video-audio-extractor",
    "subtitle-converter",
  ],
})
