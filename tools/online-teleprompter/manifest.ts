import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "video",
  secondaryCategories: ["text"],
  icon: "presentation",
  relatedGroups: ["video-recording"],
  relatedTools: [
    "webcam-test",
    "screen-recorder",
    "text-statistics",
    "audio-recorder",
  ],
  tags: [
    "teleprompter",
    "autocue",
    "scrolling script",
    "script reader",
    "mirror text",
    "presentation",
    "speech",
    "video recording",
  ],
})
