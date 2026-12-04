import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "audio",
  icon: "disc",
  tags: [
    "bin",
    "cue",
    "cue sheet",
    "audio CD",
    "CDDA",
    "disc image",
    "music player",
    "mixed mode",
  ],
  relatedGroups: ["optical-disc-images"],
  relatedTools: ["bin-cue-viewer", "iso-viewer", "cue-audio-splitter"],
})
