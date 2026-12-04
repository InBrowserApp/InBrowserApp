import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "audio",
  icon: "arrow-left-right",
  tags: [
    "audio converter",
    "batch audio converter",
    "m4a to mp3",
    "wav to mp3",
    "wma to wav",
    "ape to wav",
    "flac",
    "opus",
    "audio bitrate",
  ],
  relatedGroups: ["audio-file-preparation"],
  relatedTools: [
    "lossless-audio-converter",
    "audio-file-player",
    "audio-trimmer-merger",
  ],
})
