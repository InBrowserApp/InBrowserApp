import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "video",
  icon: "activity",
  tags: [
    "video scopes",
    "waveform monitor",
    "luma waveform",
    "vectorscope",
    "chroma",
    "color grading",
    "rec.709",
  ],
  relatedGroups: ["photography-planning"],
  relatedTools: ["lut-preview", "image-histogram", "video-frame-extractor"],
})
