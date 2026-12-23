import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "image",
  icon: "gauge",
  relatedGroups: ["image-file-optimization"],
  relatedTools: [
    "gif-resizer",
    "gif-compressor",
    "gif-maker",
    "animation-frame-extractor",
    "video-speed-changer",
  ],
  tags: [
    "GIF speed changer",
    "speed up GIF",
    "slow down GIF",
    "GIF frame delay",
    "animated GIF",
    "playback speed",
    "animation timing",
  ],
})
