import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "video",
  secondaryCategories: ["text"],
  icon: "scissors",
  relatedGroups: ["video-subtitles"],
  relatedTools: [
    "video-trimmer",
    "subtitle-drift-fixer",
    "subtitle-converter",
    "subtitle-checker",
  ],
  tags: [
    "subtitle trimmer",
    "cut subtitles",
    "trim SRT",
    "clip subtitles",
    "SRT cutter",
    "WebVTT",
    "VTT",
    "captions",
    "subtitle timing",
  ],
})
