import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "video",
  secondaryCategories: ["time"],
  icon: "clock3",
  relatedGroups: ["video-editing"],
  relatedTools: [
    "video-frame-extractor",
    "subtitle-drift-fixer",
    "subtitle-converter",
    "video-trimmer",
  ],
  tags: [
    "smpte",
    "timecode",
    "frames to timecode",
    "timecode to frames",
    "drop-frame",
    "non-drop-frame",
    "29.97",
    "59.94",
    "fps",
  ],
})
