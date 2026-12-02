import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  secondaryCategories: ["video"],
  relatedGroups: ["video-subtitles"],
  relatedTools: [
    "subtitle-drift-fixer",
    "bilingual-subtitle-merger",
    "video-subtitle-generator",
    "text-encoding-converter",
  ],
  icon: "captions",
  tags: [
    "subtitle",
    "caption",
    "converter",
    "srt",
    "vtt",
    "ass",
    "ssa",
    "sbv",
    "sub",
    "sami",
    "lrc",
    "ttml",
    "dfxp",
    "youtube",
    "transcript",
    "batch",
  ],
})
