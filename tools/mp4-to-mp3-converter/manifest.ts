import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "audio",
  secondaryCategories: ["video"],
  icon: "file-music",
  tags: [
    "mp4",
    "mp3",
    "m4v",
    "video to audio",
    "extract audio",
    "soundtrack",
    "convert",
  ],
  relatedGroups: ["video-track-extraction"],
  relatedTools: [
    "video-audio-extractor",
    "audio-trimmer-merger",
    "mov-to-mp4-converter",
  ],
})
