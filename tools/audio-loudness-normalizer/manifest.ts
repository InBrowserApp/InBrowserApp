import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "audio",
  icon: "volume-2",
  tags: [
    "audio",
    "loudness",
    "lufs",
    "normalize",
    "volume",
    "peak",
    "podcast",
    "wav",
  ],
  relatedGroups: ["audio-cleanup"],
  relatedTools: ["audio-noise-reduction", "audio-trimmer-merger"],
})
