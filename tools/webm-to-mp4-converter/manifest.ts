import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "video",
  icon: "arrow-left-right",
  relatedGroups: ["video-format-conversion"],
  relatedTools: [
    "screen-recorder",
    "video-compressor",
    "mkv-to-mp4-converter",
    "mov-to-mp4-converter",
  ],
  tags: [
    "WebM to MP4",
    "convert WebM",
    "VP8",
    "VP9",
    "H.264",
    "Opus",
    "AAC",
    "screen recording",
    "video converter",
  ],
})
