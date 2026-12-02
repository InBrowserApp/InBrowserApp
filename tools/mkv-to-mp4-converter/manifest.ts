import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "video",
  icon: "arrow-left-right",
  tags: [
    "mkv",
    "mp4",
    "matroska",
    "video",
    "remux",
    "lossless",
    "obs",
    "convert",
  ],
  relatedGroups: ["video-format-conversion"],
  relatedTools: [
    "mkv-track-extractor",
    "mov-to-mp4-converter",
    "video-metadata-cleaner",
    "video-audio-editor",
  ],
})
