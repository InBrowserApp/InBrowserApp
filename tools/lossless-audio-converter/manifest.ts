import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "audio",
  icon: "file-music",
  tags: ["audio", "lossless", "converter", "flac", "wav", "alac", "m4a", "pcm"],
  relatedGroups: ["audio-file-preparation"],
  relatedTools: ["mp3-tag-editor", "audio-trimmer-merger"],
})
