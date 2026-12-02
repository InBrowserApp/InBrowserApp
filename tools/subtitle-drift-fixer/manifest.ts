import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "video",
  secondaryCategories: ["text"],
  icon: "clock3",
  relatedGroups: ["video-subtitles"],
  relatedTools: [
    "subtitle-converter",
    "bilingual-subtitle-merger",
    "mkv-track-extractor",
  ],
  tags: [
    "subtitle",
    "sync",
    "drift",
    "timing",
    "resync",
    "srt",
    "vtt",
    "webvtt",
  ],
})
