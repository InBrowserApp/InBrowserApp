import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "video",
  secondaryCategories: ["time"],
  icon: "camera",
  relatedTools: [
    "timecode-calculator",
    "exposure-triangle-practice",
    "video-speed-changer",
  ],
  tags: [
    "timelapse",
    "time lapse",
    "intervalometer",
    "shooting interval",
    "clip length",
    "FPS",
    "photo count",
    "memory card",
    "photography",
  ],
})
