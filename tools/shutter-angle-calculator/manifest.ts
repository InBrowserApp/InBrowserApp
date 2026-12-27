import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "video",
  icon: "film",
  tags: [
    "shutter angle calculator",
    "shutter speed to angle",
    "180 degree shutter rule",
    "frame rate",
    "cinematography",
    "motion blur",
    "FPS",
    "exposure time",
  ],
  relatedGroups: ["photography-planning"],
  relatedTools: [
    "timecode-calculator",
    "nd-filter-calculator",
    "shot-list-editor",
    "video-bitrate-calculator",
  ],
})
