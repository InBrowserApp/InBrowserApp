import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "video",
  icon: "volume-x",
  tags: [
    "video",
    "audio",
    "mute",
    "remove",
    "replace",
    "sound",
    "soundtrack",
    "mp4",
  ],
  relatedGroups: ["video-editing"],
  relatedTools: [
    "video-audio-extractor",
    "mp4-to-mp3-converter",
    "video-trimmer",
  ],
})
