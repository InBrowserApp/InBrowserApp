import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "image",
  icon: "rewind",
  relatedGroups: ["image-file-optimization"],
  relatedTools: [
    "gif-speed-changer",
    "gif-compressor",
    "gif-resizer",
    "video-reverser",
  ],
  tags: [
    "reverse GIF",
    "GIF reverser",
    "play GIF backwards",
    "boomerang GIF",
    "ping pong loop",
    "reverse animation",
    "animated GIF",
  ],
})
