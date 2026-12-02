import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "video",
  secondaryCategories: ["text"],
  icon: "captions",
  relatedGroups: ["video-subtitles"],
  relatedTools: [
    "subtitle-converter",
    "mkv-track-extractor",
    "video-subtitle-generator",
  ],
  tags: [
    "subtitle",
    "caption",
    "bilingual",
    "dual-language",
    "merge",
    "combine",
    "srt",
    "webvtt",
  ],
})
