import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "audio",
  icon: "rewind",
  tags: [
    "reverse audio",
    "play backwards",
    "reverse song",
    "reverse voice",
    "mp3",
    "wav",
    "sound effects",
  ],
  relatedGroups: ["audio-file-preparation"],
  relatedTools: [
    "audio-trimmer-merger",
    "audio-speed-changer",
    "audio-converter",
    "audio-file-player",
  ],
})
