import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "video",
  icon: "arrow-left-right",
  tags: [
    "mov",
    "mp4",
    "quicktime",
    "iphone",
    "video",
    "convert",
    "h264",
    "hevc",
    "remux",
  ],
  relatedGroups: ["video-format-conversion"],
  relatedTools: [
    "video-compressor",
    "media-info-viewer",
    "browser-media-codec-test",
  ],
})
