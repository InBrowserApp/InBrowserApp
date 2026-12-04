import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "audio",
  icon: "audio-lines",
  tags: [
    "audio player",
    "music player",
    "local audio",
    "playlist",
    "mp3",
    "wav",
    "flac",
    "m4a",
    "ogg",
    "opus",
    "aiff",
    "wma",
    "ape",
    "wavpack",
  ],
  relatedGroups: ["audio-file-preparation"],
  relatedTools: [
    "bin-cue-player",
    "lossless-audio-converter",
    "media-info-viewer",
  ],
})
