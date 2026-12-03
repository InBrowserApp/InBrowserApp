import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "video",
  secondaryCategories: ["text"],
  icon: "captions",
  relatedGroups: ["video-subtitles"],
  relatedTools: [
    "subtitle-drift-fixer",
    "subtitle-converter",
    "bilingual-subtitle-merger",
  ],
  tags: [
    "subtitle",
    "caption",
    "checker",
    "quality control",
    "validator",
    "srt",
    "webvtt",
    "vtt",
    "reading speed",
    "timecode",
    "csv",
  ],
})
