import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "audio",
  icon: "list-music",
  tags: [
    "cue",
    "cue sheet",
    "flac cue splitter",
    "wav",
    "album",
    "tracks",
    "lossless",
  ],
  relatedGroups: ["audio-file-preparation"],
  relatedTools: [
    "lossless-audio-converter",
    "audio-trimmer-merger",
    "bin-cue-viewer",
  ],
})
