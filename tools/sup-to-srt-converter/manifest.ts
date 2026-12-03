import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "video",
  icon: "captions",
  tags: [
    "sup",
    "pgs",
    "srt",
    "blu-ray",
    "subtitles",
    "ocr",
    "bitmap",
    "converter",
  ],
  relatedGroups: ["video-subtitles"],
  relatedTools: [
    "subtitle-checker",
    "subtitle-drift-fixer",
    "subtitle-converter",
  ],
})
